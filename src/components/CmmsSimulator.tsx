import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertCircle,
  CheckCircle2,
  Download,
  Plus,
  Wrench,
} from 'lucide-react';
import type {
  AssetCriticality,
  AssetStatus,
  CmmsAsset,
  CmmsWorkOrder,
  WorkOrderType,
} from '../types';

interface CmmsSimulatorProps {
  assets: CmmsAsset[];
  orders: CmmsWorkOrder[];
  onAddAsset: (asset: Omit<CmmsAsset, 'id'>) => void;
  onUpdateAssetStatus: (assetId: string, status: AssetStatus) => void;
  onAddOrder: (order: Omit<CmmsWorkOrder, 'id' | 'code' | 'createdAt'>) => void;
  onCloseOrder: (orderId: string, downtimeHours: number, repairHours: number) => void;
}

export const CmmsSimulator: React.FC<CmmsSimulatorProps> = ({
  assets,
  orders,
  onAddAsset,
  onUpdateAssetStatus,
  onAddOrder,
  onCloseOrder,
}) => {
  // Asset form state
  const [tag, setTag] = useState('');
  const [name, setName] = useState('');
  const [sector, setSector] = useState('UTI Adulto');
  const [riskClass, setRiskClass] = useState<CmmsAsset['riskClass']>('Classe III');
  const [criticality, setCriticality] = useState<AssetCriticality>('Alta (Suporte à Vida)');
  const [hoursTotal, setHoursTotal] = useState('720');

  // Work order form state
  const [selectedAssetId, setSelectedAssetId] = useState(assets[0]?.id ?? '');
  const [orderType, setOrderType] = useState<WorkOrderType>('Corretiva');
  const [priority, setPriority] = useState<CmmsWorkOrder['priority']>('Alta');
  const [description, setDescription] = useState('');

  // Close OS modal-inline state
  const [closingId, setClosingId] = useState<string | null>(null);
  const [closeDowntime, setCloseDowntime] = useState('4.0');
  const [closeRepair, setCloseRepair] = useState('2.5');

  const kpis = useMemo(() => {
    const totalOperatingHours = assets.reduce((acc, a) => acc + a.operatingHoursTotal, 0);
    const correctiveOrders = orders.filter((o) => o.type === 'Corretiva');
    const failureCount = correctiveOrders.length;
    const totalRepairHours = correctiveOrders.reduce((acc, o) => acc + o.repairHours, 0);
    const openOrdersCount = orders.filter((o) => o.status !== 'Concluída').length;

    const mtbf = failureCount > 0 ? totalOperatingHours / failureCount : totalOperatingHours;
    const mttr = failureCount > 0 ? totalRepairHours / failureCount : 0;
    const availability = mtbf + mttr > 0 ? (mtbf / (mtbf + mttr)) * 100 : 100;

    // Breakdown by sector
    const sectorMap: Record<
      string,
      { assets: number; hours: number; failures: number; repairHours: number }
    > = {};
    for (const a of assets) {
      if (!sectorMap[a.sector]) {
        sectorMap[a.sector] = { assets: 0, hours: 0, failures: 0, repairHours: 0 };
      }
      sectorMap[a.sector].assets += 1;
      sectorMap[a.sector].hours += a.operatingHoursTotal;
    }
    for (const o of correctiveOrders) {
      const asset = assets.find((a) => a.id === o.assetId);
      const sec = asset?.sector || 'Não definido';
      if (!sectorMap[sec]) {
        sectorMap[sec] = { assets: 0, hours: 0, failures: 0, repairHours: 0 };
      }
      sectorMap[sec].failures += 1;
      sectorMap[sec].repairHours += o.repairHours;
    }

    const sectorRows = Object.entries(sectorMap).map(([sec, data]) => {
      const secMtbf = data.failures > 0 ? data.hours / data.failures : data.hours;
      const secMttr = data.failures > 0 ? data.repairHours / data.failures : 0;
      const secAvail = secMtbf + secMttr > 0 ? (secMtbf / (secMtbf + secMttr)) * 100 : 100;
      return {
        sector: sec,
        assets: data.assets,
        failures: data.failures,
        mtbf: secMtbf,
        mttr: secMttr,
        availability: secAvail,
      };
    });

    return {
      totalAssets: assets.length,
      openOrdersCount,
      failureCount,
      mtbf,
      mttr,
      availability,
      sectorRows,
    };
  }, [assets, orders]);

  const handleCreateAsset = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTag = tag.trim().toUpperCase();
    const cleanName = name.trim();
    if (!cleanTag || !cleanName) return;
    onAddAsset({
      tag: cleanTag,
      name: cleanName,
      sector: sector.trim() || 'UTI Adulto',
      riskClass,
      criticality,
      status: 'Operacional',
      operatingHoursTotal: Math.max(1, Number(hoursTotal) || 720),
      lastCalibrationDate: new Date().toISOString().slice(0, 10),
    });
    setTag('');
    setName('');
  };

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const targetAssetId = selectedAssetId || assets[0]?.id;
    if (!targetAssetId || !description.trim()) return;
    onAddOrder({
      assetId: targetAssetId,
      type: orderType,
      priority,
      status: 'Aberta',
      description: description.trim(),
      downtimeHours: 0,
      repairHours: 0,
    });
    if (orderType === 'Corretiva') {
      onUpdateAssetStatus(targetAssetId, 'Em Manutenção');
    }
    setDescription('');
  };

  const handleConfirmClose = (order: CmmsWorkOrder) => {
    const dt = Math.max(0, Number(closeDowntime) || 0);
    const rp = Math.max(0, Number(closeRepair) || 0);
    onCloseOrder(order.id, dt, rp);
    onUpdateAssetStatus(order.assetId, 'Operacional');
    setClosingId(null);
  };

  const handleExportCsv = () => {
    const header = [
      'Codigo_OS',
      'Tag_Ativo',
      'Equipamento',
      'Setor',
      'Tipo_OS',
      'Prioridade',
      'Status_OS',
      'Downtime_h',
      'Reparo_h',
      'Criada_em',
    ].join(';');

    const lines = orders.map((o) => {
      const asset = assets.find((a) => a.id === o.assetId);
      return [
        o.code,
        asset?.tag ?? '-',
        (asset?.name ?? '-').replace(/;/g, ','),
        asset?.sector ?? '-',
        o.type,
        o.priority,
        o.status,
        o.downtimeHours.toFixed(2),
        o.repairHours.toFixed(2),
        o.createdAt,
      ].join(';');
    });

    const csvContent = '\uFEFF' + [header, ...lines].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pyclinic-cmms-relatorio-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 py-6 space-y-6">
      {/* Header & CSV Export */}
      <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#F1F5F9] flex items-center gap-2">
            <Wrench className="w-5 h-5 text-[#06B6D4]" />
            Simulador CMMS Hospitalar (Tempo Real)
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Cadastre ativos clínicos, abra e conclua Ordens de Serviço e acompanhe MTBF, MTTR e Disponibilidade Inerente em tempo real.
          </p>
        </div>
        <button
          onClick={handleExportCsv}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#10B981] hover:bg-emerald-400 text-[#0B1120] text-xs font-bold transition-colors"
        >
          <Download className="w-4 h-4" />
          <span>Exportar Relatório CSV</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-4">
          <div className="text-[11px] text-slate-400 uppercase tracking-wider">Ativos na Frota</div>
          <div className="text-2xl font-mono font-bold text-[#F1F5F9] mt-1">{kpis.totalAssets}</div>
        </div>
        <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-4">
          <div className="text-[11px] text-slate-400 uppercase tracking-wider">OS Abertas / Bancada</div>
          <div className="text-2xl font-mono font-bold text-[#F59E0B] mt-1">
            {kpis.openOrdersCount}
          </div>
        </div>
        <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-4">
          <div className="text-[11px] text-slate-400 uppercase tracking-wider">MTBF Global</div>
          <div className="text-2xl font-mono font-bold text-[#06B6D4] mt-1">
            {kpis.mtbf.toFixed(1)} h
          </div>
        </div>
        <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-4">
          <div className="text-[11px] text-slate-400 uppercase tracking-wider">MTTR Médio</div>
          <div className="text-2xl font-mono font-bold text-[#F1F5F9] mt-1">
            {kpis.mttr.toFixed(2)} h
          </div>
        </div>
        <div className="rounded-xl border border-[#10B981]/40 bg-[#111827] p-4 col-span-2 lg:col-span-1">
          <div className="text-[11px] text-slate-400 uppercase tracking-wider">Disponibilidade</div>
          <div className="text-2xl font-mono font-bold text-[#10B981] mt-1">
            {kpis.availability.toFixed(2)}%
          </div>
        </div>
      </div>

      {/* Forms Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* New Asset Form */}
        <form
          onSubmit={handleCreateAsset}
          className="rounded-xl border border-[#1E293B] bg-[#111827] p-4 space-y-3"
        >
          <h3 className="text-sm font-bold text-[#F1F5F9] flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#06B6D4]" />
            Cadastrar Novo Ativo Médico
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              type="text"
              placeholder="Tag (ex: EC-UTI-019)"
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              className="px-3 py-2 rounded-lg bg-[#0B1120] border border-[#1E293B] text-xs text-[#F1F5F9] focus:outline-none focus:border-[#06B6D4]"
              required
            />
            <input
              type="text"
              placeholder="Nome do equipamento"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="px-3 py-2 rounded-lg bg-[#0B1120] border border-[#1E293B] text-xs text-[#F1F5F9] focus:outline-none focus:border-[#06B6D4]"
              required
            />
            <input
              type="text"
              placeholder="Setor (ex: UTI Adulto)"
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              className="px-3 py-2 rounded-lg bg-[#0B1120] border border-[#1E293B] text-xs text-[#F1F5F9] focus:outline-none focus:border-[#06B6D4]"
            />
            <select
              value={riskClass}
              onChange={(e) => setRiskClass(e.target.value as CmmsAsset['riskClass'])}
              className="px-3 py-2 rounded-lg bg-[#0B1120] border border-[#1E293B] text-xs text-[#F1F5F9]"
            >
              <option value="Classe I">ANVISA Classe I</option>
              <option value="Classe II">ANVISA Classe II</option>
              <option value="Classe III">ANVISA Classe III</option>
              <option value="Classe IV">ANVISA Classe IV</option>
            </select>
            <select
              value={criticality}
              onChange={(e) => setCriticality(e.target.value as AssetCriticality)}
              className="px-3 py-2 rounded-lg bg-[#0B1120] border border-[#1E293B] text-xs text-[#F1F5F9]"
            >
              <option value="Alta (Suporte à Vida)">Alta (Suporte à Vida)</option>
              <option value="Média (Diagnóstico)">Média (Diagnóstico)</option>
              <option value="Baixa (Apoio)">Baixa (Apoio)</option>
            </select>
            <input
              type="number"
              min="1"
              placeholder="Horas operação acumuladas"
              value={hoursTotal}
              onChange={(e) => setHoursTotal(e.target.value)}
              className="px-3 py-2 rounded-lg bg-[#0B1120] border border-[#1E293B] text-xs text-[#F1F5F9]"
            />
          </div>
          <button
            type="submit"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#06B6D4] hover:bg-cyan-400 text-[#0B1120] text-xs font-bold transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Adicionar à Frota</span>
          </button>
        </form>

        {/* New Work Order Form */}
        <form
          onSubmit={handleCreateOrder}
          className="rounded-xl border border-[#1E293B] bg-[#111827] p-4 space-y-3"
        >
          <h3 className="text-sm font-bold text-[#F1F5F9] flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-[#F59E0B]" />
            Abrir Ordem de Serviço (OS)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <select
              value={selectedAssetId || assets[0]?.id}
              onChange={(e) => setSelectedAssetId(e.target.value)}
              className="sm:col-span-3 px-3 py-2 rounded-lg bg-[#0B1120] border border-[#1E293B] text-xs text-[#F1F5F9]"
            >
              {assets.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.tag} — {a.name} ({a.sector})
                </option>
              ))}
            </select>

            <select
              value={orderType}
              onChange={(e) => setOrderType(e.target.value as WorkOrderType)}
              className="px-3 py-2 rounded-lg bg-[#0B1120] border border-[#1E293B] text-xs text-[#F1F5F9]"
            >
              <option value="Corretiva">Corretiva</option>
              <option value="Preventiva">Preventiva</option>
              <option value="Calibração">Calibração</option>
            </select>

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as CmmsWorkOrder['priority'])}
              className="px-3 py-2 rounded-lg bg-[#0B1120] border border-[#1E293B] text-xs text-[#F1F5F9]"
            >
              <option value="Crítica">Prioridade Crítica</option>
              <option value="Alta">Prioridade Alta</option>
              <option value="Normal">Prioridade Normal</option>
            </select>

            <input
              type="text"
              placeholder="Descrição do defeito / serviço"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="px-3 py-2 rounded-lg bg-[#0B1120] border border-[#1E293B] text-xs text-[#F1F5F9] focus:outline-none focus:border-[#06B6D4]"
              required
            />
          </div>
          <button
            type="submit"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F59E0B] hover:bg-amber-400 text-[#0B1120] text-xs font-bold transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Registrar OS</span>
          </button>
        </form>
      </div>

      {/* Sector KPI Breakdown */}
      <div className="rounded-xl border border-[#1E293B] bg-[#111827] overflow-hidden">
        <div className="px-4 py-3 border-b border-[#1E293B] bg-[#0B1120]/60">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#06B6D4]">
            KPIs de Confiabilidade por Setor
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0B1120] text-slate-400 border-b border-[#1E293B]">
              <tr>
                <th className="px-4 py-2.5">Setor</th>
                <th className="px-4 py-2.5">Ativos</th>
                <th className="px-4 py-2.5">Falhas Corretivas</th>
                <th className="px-4 py-2.5">MTBF</th>
                <th className="px-4 py-2.5">MTTR</th>
                <th className="px-4 py-2.5">Disponibilidade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E293B]">
              {kpis.sectorRows.map((row) => (
                <tr key={row.sector} className="hover:bg-[#0B1120]/40">
                  <td className="px-4 py-2.5 font-semibold text-[#F1F5F9]">{row.sector}</td>
                  <td className="px-4 py-2.5 font-mono">{row.assets}</td>
                  <td className="px-4 py-2.5 font-mono">{row.failures}</td>
                  <td className="px-4 py-2.5 font-mono text-[#06B6D4]">{row.mtbf.toFixed(1)} h</td>
                  <td className="px-4 py-2.5 font-mono">{row.mttr.toFixed(2)} h</td>
                  <td className="px-4 py-2.5 font-mono font-bold text-[#10B981]">
                    {row.availability.toFixed(2)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Work Orders Table */}
      <div className="rounded-xl border border-[#1E293B] bg-[#111827] overflow-hidden">
        <div className="px-4 py-3 border-b border-[#1E293B] bg-[#0B1120]/60">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#06B6D4]">
            Ordens de Serviço ({orders.length})
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0B1120] text-slate-400 border-b border-[#1E293B]">
              <tr>
                <th className="px-4 py-2.5">Código</th>
                <th className="px-4 py-2.5">Equipamento</th>
                <th className="px-4 py-2.5">Tipo / Prioridade</th>
                <th className="px-4 py-2.5">Descrição</th>
                <th className="px-4 py-2.5">Reparo (h)</th>
                <th className="px-4 py-2.5">Status / Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E293B]">
              {orders.map((order) => {
                const asset = assets.find((a) => a.id === order.assetId);
                const isClosed = order.status === 'Concluída';
                const isClosingThis = closingId === order.id;

                return (
                  <tr key={order.id} className="hover:bg-[#0B1120]/40 align-top">
                    <td className="px-4 py-3 font-mono font-semibold text-[#06B6D4] whitespace-nowrap">
                      {order.code}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-[#F1F5F9]">{asset?.tag || '—'}</div>
                      <div className="text-[11px] text-slate-400">{asset?.name || 'Ativo'}</div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-200 mr-1">
                        {order.type}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded ${
                          order.priority === 'Crítica'
                            ? 'bg-[#F59E0B]/20 text-[#F59E0B]'
                            : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        {order.priority}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-300 max-w-md">{order.description}</td>
                    <td className="px-4 py-3 font-mono">{order.repairHours.toFixed(1)} h</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {isClosed ? (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#10B981]/15 text-[#10B981] font-semibold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Concluída
                        </span>
                      ) : isClosingThis ? (
                        <div className="flex flex-col gap-1.5 bg-[#0B1120] p-2 rounded border border-[#1E293B]">
                          <div className="flex items-center gap-1.5">
                            <label className="text-[10px] text-slate-400">Parada(h):</label>
                            <input
                              type="number"
                              step="0.5"
                              value={closeDowntime}
                              onChange={(e) => setCloseDowntime(e.target.value)}
                              className="w-14 px-1.5 py-0.5 rounded bg-[#111827] border border-[#1E293B] text-xs"
                            />
                            <label className="text-[10px] text-slate-400">Reparo(h):</label>
                            <input
                              type="number"
                              step="0.5"
                              value={closeRepair}
                              onChange={(e) => setCloseRepair(e.target.value)}
                              className="w-14 px-1.5 py-0.5 rounded bg-[#111827] border border-[#1E293B] text-xs"
                            />
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => handleConfirmClose(order)}
                              className="px-2 py-1 rounded bg-[#10B981] text-[#0B1120] font-bold text-[11px]"
                            >
                              Confirmar
                            </button>
                            <button
                              onClick={() => setClosingId(null)}
                              className="px-2 py-1 rounded bg-slate-800 text-slate-300 text-[11px]"
                            >
                              Cancelar
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => setClosingId(order.id)}
                          className="px-2.5 py-1 rounded bg-[#06B6D4]/15 border border-[#06B6D4]/40 text-[#06B6D4] hover:bg-[#06B6D4]/25 font-semibold"
                        >
                          Concluir OS
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
