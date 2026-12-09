import { useMemo, useState } from "react";
import type { CmmsAsset, CmmsAssetStatus, CmmsOrder, CmmsOsType, PersistedState } from "../types";

interface Props {
  assets: CmmsAsset[];
  orders: CmmsOrder[];
  onChange: (patch: Partial<PersistedState>) => void;
}

function kpisFor(assets: CmmsAsset[], orders: CmmsOrder[]) {
  const closedCorrective = orders.filter((o) => o.tipo === "corretiva" && o.status === "fechada");
  const horasOp = assets.reduce((a, x) => a + (Number(x.horasOperacao) || 0), 0);
  const mtbf = closedCorrective.length ? horasOp / closedCorrective.length : null;
  const mttr = closedCorrective.length
    ? closedCorrective.reduce((a, o) => a + (Number(o.horasReparo) || 0), 0) / closedCorrective.length
    : null;
  const disponibilidade = mtbf !== null && mttr !== null && mtbf + mttr > 0 ? (mtbf / (mtbf + mttr)) * 100 : null;
  return { closedCorrective, horasOp, mtbf, mttr, disponibilidade };
}

function fmt(v: number | null, suffix = "") {
  return v === null ? "—" : `${v.toFixed(1)}${suffix}`;
}

function downloadCsv(filename: string, rows: (string | number)[][]) {
  const csv = rows.map((r) => r.map((c) => `"${String(c).replaceAll('"', '""')}"`).join(";")).join("\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

const inputCls = "w-full rounded-lg border border-[#D3E0EE] bg-[#F7FAFD] px-3 py-2 text-sm text-slate-800";
const labelCls = "mb-1 block text-[11px] font-bold tracking-wider text-slate-400";

export default function CmmsSimulator({ assets, orders, onChange }: Props) {
  const [assetForm, setAssetForm] = useState({ tag: "", nome: "", setor: "UTI", classeRisco: "II" as CmmsAsset["classeRisco"], status: "operante" as CmmsAssetStatus, horasOperacao: 720 });
  const [osForm, setOsForm] = useState({ assetId: "", tipo: "corretiva" as CmmsOsType, titulo: "", horasParada: 4, horasReparo: 2 });
  const [msg, setMsg] = useState("");

  const k = useMemo(() => kpisFor(assets, orders), [assets, orders]);
  const openOrders = orders.filter((o) => o.status === "aberta").length;
  const closedPreventive = orders.filter((o) => o.tipo === "preventiva" && o.status === "fechada").length;

  // Per-sector open corrective count (same grouping idea as M7)
  const bySector = useMemo(() => {
    const map: Record<string, number> = {};
    for (const o of orders) {
      if (o.status !== "aberta") continue;
      const a = assets.find((x) => x.id === o.assetId);
      const s = a?.setor ?? "Sem ativo";
      map[s] = (map[s] ?? 0) + 1;
    }
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [assets, orders]);

  const addAsset = () => {
    if (!assetForm.tag.trim() || !assetForm.nome.trim()) { setMsg("Preencha tag e nome do ativo."); return; }
    const asset: CmmsAsset = { id: `a${Date.now()}`, ...assetForm, tag: assetForm.tag.trim(), nome: assetForm.nome.trim(), horasOperacao: Number(assetForm.horasOperacao) || 0 };
    onChange({ assets: [...assets, asset] });
    setMsg(`Ativo ${asset.tag} cadastrado.`);
    setAssetForm({ tag: "", nome: "", setor: "UTI", classeRisco: "II", status: "operante", horasOperacao: 720 });
  };

  const addOrder = () => {
    const assetId = osForm.assetId || assets[0]?.id;
    if (!assetId || !osForm.titulo.trim()) { setMsg("Escolha o ativo e dê um título à OS."); return; }
    const order: CmmsOrder = {
      id: `o${Date.now()}`, assetId, tipo: osForm.tipo, status: "aberta", titulo: osForm.titulo.trim(),
      horasParada: Number(osForm.horasParada) || 0, horasReparo: Number(osForm.horasReparo) || 0,
    };
    onChange({ orders: [...orders, order] });
    setMsg(`OS "${order.titulo}" aberta. Feche quando terminar para ela entrar no MTTR/MTBF.`);
    setOsForm({ ...osForm, titulo: "", horasParada: 4, horasReparo: 2 });
  };

  const closeOrder = (id: string) => {
    onChange({ orders: orders.map((o) => (o.id === id ? { ...o, status: "fechada" as const } : o)) });
    setMsg("OS fechada: KPIs recalculados em tempo real.");
  };
  const removeOrder = (id: string) => onChange({ orders: orders.filter((o) => o.id !== id) });
  const removeAsset = (id: string) => {
    onChange({ assets: assets.filter((a) => a.id !== id), orders: orders.filter((o) => o.assetId !== id) });
    setMsg("Ativo removido (e suas OS).");
  };

  const exportAssetsCsv = () =>
    downloadCsv("ativos-cmms.csv", [
      ["tag", "nome", "setor", "classe_risco", "status", "horas_operacao"],
      ...assets.map((a) => [a.tag, a.nome, a.setor, a.classeRisco, a.status, a.horasOperacao]),
    ]);
  const exportOrdersCsv = () =>
    downloadCsv("ordens-servico-cmms.csv", [
      ["id", "tag_equipamento", "tipo", "status", "titulo", "horas_parada", "horas_reparo"],
      ...orders.map((o) => [o.id, assets.find((a) => a.id === o.assetId)?.tag ?? "?", o.tipo, o.status, o.titulo, o.horasParada, o.horasReparo]),
      [],
      ["KPI", "valor"],
      ["MTBF_h", k.mtbf === null ? "" : k.mtbf.toFixed(2)],
      ["MTTR_h", k.mttr === null ? "" : k.mttr.toFixed(2)],
      ["Disponibilidade_%", k.disponibilidade === null ? "" : k.disponibilidade.toFixed(2)],
    ]);

  const kpiCard = (label: string, value: string, hint: string, color: string) => (
    <div className="rounded-xl border border-[#D3E0EE] bg-white shadow-[0_1px_4px_rgba(11,46,79,0.08)] p-4">
      <p className="text-[11px] font-bold tracking-wider text-slate-400">{label}</p>
      <p className="mt-1 text-2xl font-black" style={{ color }}>{value}</p>
      <p className="mt-1 text-[11px] leading-4 text-slate-500">{hint}</p>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-6">
      <h2 className="text-2xl font-black text-[#14497A]">🏥🐍 Simulador Final CMMS 📊</h2>
      <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-400">
        Cadastre ativos, abra/feche OS corretivas e preventivas e veja MTBF, MTTR e Disponibilidade recalcularem na hora.
        Preventivas <b className="text-slate-700">não</b> contam no MTBF. Fórmula: MTBF = Σ horas de operação ÷ falhas corretivas fechadas ·
        MTTR = média do tempo de reparo das corretivas fechadas · Disponibilidade = MTBF ÷ (MTBF+MTTR). Tudo salvo no navegador.
      </p>
      {msg && <p className="mt-3 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-2 text-sm text-[#14497A]" role="status">{msg}</p>}

      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-5">
        {kpiCard("MTBF", fmt(k.mtbf, " h"), `${k.horasOp.toFixed(0)} h operadas ÷ ${k.closedCorrective.length} falha(s) corretiva(s) fechada(s)`, "#3776AB")}
        {kpiCard("MTTR", fmt(k.mttr, " h"), "Média de reparo das corretivas fechadas", "#10B981")}
        {kpiCard("DISPONIBILIDADE", fmt(k.disponibilidade, "%"), "MTBF ÷ (MTBF+MTTR)", "#D97706")}
        {kpiCard("OS ABERTAS", String(openOrders), bySector.length ? `Pior setor: ${bySector[0][0]} (${bySector[0][1]})` : "Nenhuma OS aberta", "#F87171")}
        {kpiCard("PREVENTIVAS FECHADAS", String(closedPreventive), `${assets.length} ativo(s) · ${orders.length} OS no total`, "#A78BFA")}
      </div>

      <div className="mt-5 grid gap-4 xl:grid-cols-2">
        <section className="rounded-xl border border-[#D3E0EE] bg-white shadow-[0_1px_4px_rgba(11,46,79,0.08)] p-4" aria-label="Cadastrar ativo">
          <h3 className="font-bold">➕ Novo ativo</h3>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div><label className={labelCls} htmlFor="cm-tag">TAG</label><input id="cm-tag" className={inputCls} value={assetForm.tag} onChange={(e) => setAssetForm({ ...assetForm, tag: e.target.value })} placeholder="EQ-007" /></div>
            <div><label className={labelCls} htmlFor="cm-setor">SETOR</label>
              <select id="cm-setor" className={inputCls} value={assetForm.setor} onChange={(e) => setAssetForm({ ...assetForm, setor: e.target.value })}>
                {["UTI", "Emergencia", "Centro Cirurgico", "CME", "Enfermaria"].map((s) => <option key={s}>{s}</option>)}
              </select></div>
            <div className="col-span-2"><label className={labelCls} htmlFor="cm-nome">NOME DO EQUIPAMENTO</label><input id="cm-nome" className={inputCls} value={assetForm.nome} onChange={(e) => setAssetForm({ ...assetForm, nome: e.target.value })} placeholder="Ex.: Monitor multiparametrico" /></div>
            <div><label className={labelCls} htmlFor="cm-classe">CLASSE DE RISCO (ANVISA)</label>
              <select id="cm-classe" className={inputCls} value={assetForm.classeRisco} onChange={(e) => setAssetForm({ ...assetForm, classeRisco: e.target.value as CmmsAsset["classeRisco"] })}>
                <option>I</option><option>II</option><option>III</option></select></div>
            <div><label className={labelCls} htmlFor="cm-status">STATUS</label>
              <select id="cm-status" className={inputCls} value={assetForm.status} onChange={(e) => setAssetForm({ ...assetForm, status: e.target.value as CmmsAssetStatus })}>
                <option value="operante">operante</option><option value="em_manutencao">em manutencao</option><option value="parado">parado</option><option value="calibrando">calibrando</option></select></div>
            <div><label className={labelCls} htmlFor="cm-horas">HORAS DE OPERAÇÃO (período)</label><input id="cm-horas" type="number" min={0} className={inputCls} value={assetForm.horasOperacao} onChange={(e) => setAssetForm({ ...assetForm, horasOperacao: Number(e.target.value) })} /></div>
          </div>
          <button onClick={addAsset} className="mt-3 rounded-lg bg-[#3776AB] px-4 py-2 text-sm font-bold text-white">Cadastrar ativo</button>
        </section>

        <section className="rounded-xl border border-[#D3E0EE] bg-white shadow-[0_1px_4px_rgba(11,46,79,0.08)] p-4" aria-label="Registrar ordem de serviço">
          <h3 className="font-bold">🧾 Nova ordem de serviço</h3>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div><label className={labelCls} htmlFor="os-asset">ATIVO</label>
              <select id="os-asset" className={inputCls} value={osForm.assetId} onChange={(e) => setOsForm({ ...osForm, assetId: e.target.value })}>
                <option value="">(primeiro da lista)</option>
                {assets.map((a) => <option key={a.id} value={a.id}>{a.tag} · {a.nome}</option>)}
              </select></div>
            <div><label className={labelCls} htmlFor="os-tipo">TIPO</label>
              <select id="os-tipo" className={inputCls} value={osForm.tipo} onChange={(e) => setOsForm({ ...osForm, tipo: e.target.value as CmmsOsType })}>
                <option value="corretiva">corretiva</option><option value="preventiva">preventiva</option></select></div>
            <div className="col-span-2"><label className={labelCls} htmlFor="os-titulo">TÍTULO / SERVIÇO</label><input id="os-titulo" className={inputCls} value={osForm.titulo} onChange={(e) => setOsForm({ ...osForm, titulo: e.target.value })} placeholder="Ex.: Troca de bateria" /></div>
            <div><label className={labelCls} htmlFor="os-parada">HORAS PARADA</label><input id="os-parada" type="number" min={0} step="0.5" className={inputCls} value={osForm.horasParada} onChange={(e) => setOsForm({ ...osForm, horasParada: Number(e.target.value) })} /></div>
            <div><label className={labelCls} htmlFor="os-reparo">HORAS DE REPARO</label><input id="os-reparo" type="number" min={0} step="0.5" className={inputCls} value={osForm.horasReparo} onChange={(e) => setOsForm({ ...osForm, horasReparo: Number(e.target.value) })} /></div>
          </div>
          <button onClick={addOrder} className="mt-3 rounded-lg bg-[#10B981] px-4 py-2 text-sm font-bold text-white">Abrir OS</button>
        </section>
      </div>

      <div className="mt-5 grid gap-4 xl:grid-cols-2">
        <section className="overflow-hidden rounded-xl border border-[#D3E0EE] bg-white shadow-[0_1px_4px_rgba(11,46,79,0.08)]" aria-label="Tabela de ativos">
          <header className="flex items-center justify-between px-4 py-3">
            <h3 className="font-bold text-[#14497A]">🚑 Frota ({assets.length})</h3>
            <button onClick={exportAssetsCsv} className="rounded-lg border border-[#D3E0EE] bg-[#F7FAFD] px-3 py-1.5 text-xs font-semibold">⬇ CSV ativos</button>
          </header>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12.5px]">
              <thead className="bg-[#F7FAFD] text-slate-400"><tr>{["Tag", "Equipamento", "Setor/Risco", "Status", "MTBF asset", ""].map((h) => <th key={h} className="px-3 py-2 font-semibold">{h}</th>)}</tr></thead>
              <tbody>
                {assets.map((a) => {
                  const ak = kpisFor([a], orders.filter((o) => o.assetId === a.id));
                  return (
                    <tr key={a.id} className="border-t border-[#D3E0EE]">
                      <td className="px-3 py-2 font-mono font-bold">{a.tag}</td>
                      <td className="px-3 py-2">{a.nome}<span className="block text-[11px] text-slate-500">{a.horasOperacao} h operadas</span></td>
                      <td className="px-3 py-2">{a.setor}<span className="block text-[11px] text-amber-700">classe {a.classeRisco}</span></td>
                      <td className="px-3 py-2"><span className={`rounded px-1.5 py-0.5 text-[11px] font-semibold ${a.status === "operante" ? "bg-emerald-500/15 text-emerald-700" : "bg-amber-500/15 text-amber-700"}`}>{a.status}</span></td>
                      <td className="px-3 py-2 font-mono">{fmt(ak.mtbf, "h")}<span className="block text-[11px] text-slate-500">MTTR {fmt(ak.mttr, "h")}</span></td>
                      <td className="px-3 py-2"><button onClick={() => removeAsset(a.id)} className="text-xs text-red-600 hover:text-red-700" aria-label={`Remover ${a.tag}`}>🗑</button></td>
                    </tr>
                  );
                })}
                {assets.length === 0 && <tr><td colSpan={6} className="px-3 py-6 text-center text-slate-500">Nenhum ativo. Cadastre o primeiro acima.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>

        <section className="overflow-hidden rounded-xl border border-[#D3E0EE] bg-white shadow-[0_1px_4px_rgba(11,46,79,0.08)]" aria-label="Tabela de ordens de serviço">
          <header className="flex items-center justify-between px-4 py-3">
            <h3 className="font-bold text-[#14497A]">🧾 Ordens de serviço ({orders.length})</h3>
            <button onClick={exportOrdersCsv} className="rounded-lg border border-[#D3E0EE] bg-[#F7FAFD] px-3 py-1.5 text-xs font-semibold">⬇ CSV OS + KPIs</button>
          </header>
          <div className="max-h-[420px] overflow-auto">
            <table className="w-full text-left text-[12.5px]">
              <thead className="sticky top-0 bg-[#F7FAFD] text-slate-400"><tr>{["Equip.", "Tipo", "Serviço", "Status", "Parada/Reparo", ""].map((h) => <th key={h} className="px-3 py-2 font-semibold">{h}</th>)}</tr></thead>
              <tbody>
                {orders.map((o) => {
                  const a = assets.find((x) => x.id === o.assetId);
                  return (
                    <tr key={o.id} className="border-t border-[#D3E0EE]">
                      <td className="px-3 py-2 font-mono font-bold">{a?.tag ?? "?"}</td>
                      <td className="px-3 py-2"><span className={`rounded px-1.5 py-0.5 text-[11px] font-semibold ${o.tipo === "corretiva" ? "bg-red-500/15 text-red-600" : "bg-cyan-500/15 text-[#3776AB]"}`}>{o.tipo}</span></td>
                      <td className="px-3 py-2">{o.titulo}</td>
                      <td className="px-3 py-2"><span className={o.status === "aberta" ? "text-amber-700" : "text-emerald-700"}>{o.status}</span></td>
                      <td className="px-3 py-2 font-mono">{o.horasParada}h / {o.horasReparo}h</td>
                      <td className="whitespace-nowrap px-3 py-2">
                        {o.status === "aberta" && <button onClick={() => closeOrder(o.id)} className="mr-2 text-xs font-bold text-emerald-700">Fechar ✓</button>}
                        <button onClick={() => removeOrder(o.id)} className="text-xs text-red-600" aria-label="Excluir OS">🗑</button>
                      </td>
                    </tr>
                  );
                })}
                {orders.length === 0 && <tr><td colSpan={6} className="px-3 py-6 text-center text-slate-500">Nenhuma OS registrada.</td></tr>}
              </tbody>
            </table>
          </div>
          {bySector.length > 0 && (
            <p className="border-t border-[#D3E0EE] px-4 py-2.5 text-[12px] text-slate-400">
              OS abertas por setor: {bySector.map(([s, n]) => `${s}: ${n}`).join(" · ")}
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
