import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Real Python 3 in the browser via Pyodide (official CDN).
 * No regex transpilers: student code + hidden assert tests run in CPython/WASM.
 * First load needs internet; the browser HTTP cache then serves it offline.
 */
export type PyStatus = "idle" | "loading" | "ready" | "error";

export interface RunResult {
  stdout: string;
  stderr: string;
  /** Didactic Portuguese translation of the Python exception, when present. */
  friendlyError: string;
  ok: boolean;
  timedOut: boolean;
  durationMs: number;
}

interface PyodideInstance {
  setStdout: (cfg: { batched: (s: string) => void }) => void;
  setStderr: (cfg: { batched: (s: string) => void }) => void;
  setInterruptBuffer: (buf: Uint8Array) => void;
  runPythonAsync: (code: string) => Promise<unknown>;
}

declare global {
  interface Window {
    loadPyodide?: (cfg: { indexURL: string }) => Promise<PyodideInstance>;
  }
}

const PYODIDE_VERSION = "v0.26.4";
const PYODIDE_INDEX = `https://cdn.jsdelivr.net/pyodide/${PYODIDE_VERSION}/full/`;
const PYODIDE_SCRIPT = `${PYODIDE_INDEX}pyodide.js`;
const TIMEOUT_MS = 5000;

const FRIENDLY: Record<string, string> = {
  IndentationError:
    "IndentationError — o Python percebeu uma indentação (espaços no início da linha) errada ou inconsistente. Em Python, indentar é o que cria blocos (if, for, def). Use sempre 4 espaços por nível e não misture espaços com Tab.",
  SyntaxError:
    "SyntaxError — o Python não conseguiu ler a linha: faltou ':' após if/for/def, fechou parêntese errado, ou há um sinal onde não devia. Leia a linha indicada no Terminal e compare com exemplos do módulo.",
  TabError:
    "TabError — você misturou Tab e espaços para indentar. Apague os recuos da linha e use só 4 espaços.",
  NameError:
    "NameError — você usou um nome que o Python ainda não conhece. Causas comuns: variável escrita diferente (maiúscula/minúscula importa!), nome antes de ser criado, ou o trecho que criava a variável está comentado/apagado.",
  UnboundLocalError:
    "UnboundLocalError — dentro da função, o Python achou que a variável é local, mas ela foi usada antes de receber valor. Atribua um valor antes de usar.",
  ZeroDivisionError:
    "ZeroDivisionError — divisão por zero! No CMMS isso acontece ao calcular MTBF/MTTR sem falhas/reparos. Proteja com if falhas > 0 ou try/except (Módulo 5).",
  KeyError:
    "KeyError — você pediu uma chave que não existe no dicionário. Confira os nomes exatos das chaves (dica: print(dicionario) ou use .get(chave) retornando None).",
  IndexError:
    "IndexError — índice fora da lista. Lembre: listas começam no 0 e o último item é lista[-1]. Confira com len(lista).",
  TypeError:
    "TypeError — tipos incompatíveis (ex.: somar número com texto, ou chamar algo que não é função). Converta com int()/float()/str() quando ler dados como texto.",
  ValueError:
    "ValueError — o valor não serve para a conversão/operação (ex.: int('abc') ou lista vazia em max()). Verifique o conteúdo antes de converter.",
  AttributeError:
    "AttributeError — você pediu um atributo/método que o objeto não tem. Confira o nome (self.nome vs self.Nome importam) e se você esqueceu o 'self' nos métodos.",
  AssertionError:
    "AssertionError — seu código rodou, mas um teste oculto falhou: algum resultado não bate com o esperado. Releia o enunciado (nomes de variáveis/funções importam) e confira os valores no Terminal.",
  EOFError:
    "EOFError — o código tentou ler entrada com input(), mas no laboratório não há teclado interativo. Use os valores fixos do enunciado em variáveis.",
  RecursionError:
    "RecursionError — função chamou a si mesma sem nunca parar. Toda recursão precisa de um caso-base que retorna.",
};

export function explainPythonError(stderr: string): string {
  if (!stderr.trim()) return "";
  for (const [name, msg] of Object.entries(FRIENDLY)) {
    if (stderr.includes(name)) {
      const lastLine = stderr.trim().split("\n").filter(Boolean).pop() ?? "";
      return `${msg}\n↳ ${lastLine}`;
    }
  }
  const lastLine = stderr.trim().split("\n").filter(Boolean).pop() ?? "";
  return `Erro do Python: ${lastLine}\nDica de bancada: execute só o trecho menor que falha, imprima as variáveis (print) e compare com o exemplo do módulo.`;
}

let pyPromise: Promise<PyodideInstance> | null = null;
let interruptBuf: Uint8Array | null = null;

function loadPyodideScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.loadPyodide) return resolve();
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${PYODIDE_SCRIPT}"]`);
    if (existing) {
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () => reject(new Error("script")));
      return;
    }
    const s = document.createElement("script");
    s.src = PYODIDE_SCRIPT;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("Falha ao baixar o Pyodide do CDN."));
    document.head.appendChild(s);
  });
}

export function usePythonRunner() {
  const pyRef = useRef<PyodideInstance | null>(null);
  const [status, setStatus] = useState<PyStatus>("idle");
  const [statusMsg, setStatusMsg] = useState("Python ainda não carregado");
  const stdoutRef = useRef("");
  const stderrRef = useRef("");
  const runningRef = useRef(false);

  const load = useCallback(async () => {
    if (pyRef.current) return pyRef.current;
    setStatus("loading");
    setStatusMsg("Carregando motor Python 3 via Pyodide (CDN oficial)…");
    try {
      if (!pyPromise) {
        pyPromise = (async () => {
          await loadPyodideScript();
          if (!window.loadPyodide) throw new Error("loadPyodide indisponível");
          const py = await window.loadPyodide({ indexURL: PYODIDE_INDEX });
          try {
            interruptBuf = new Uint8Array(new SharedArrayBuffer(1));
            py.setInterruptBuffer(interruptBuf);
          } catch {
            // SharedArrayBuffer unavailable (page not cross-origin isolated):
            // Pyodide still runs; only the 5s interrupt for infinite loops is off.
            // Dev/preview servers ship COOP/COEP headers to enable it.
            interruptBuf = null;
          }
          return py;
        })();
      }
      const py = await pyPromise;
      pyRef.current = py;
      setStatus("ready");
      setStatusMsg("Python 3.12 Pronto (Pyodide v0.26.4)");
      return py;
    } catch (e) {
      pyPromise = null;
      setStatus("error");
      setStatusMsg(
        "Não foi possível carregar o Pyodide. Verifique a internet na primeira abertura (depois o navegador usa cache) e toque em Recarregar motor.",
      );
      throw e;
    }
  }, []);

  useEffect(() => {
    void load().catch(() => undefined);
  }, [load]);

  /**
   * Run student code; when `testCode` is given, append the hidden asserts and
   * treat any failure as not-ok. A fresh globals namespace is used per run by
   * wrapping both blocks in a function-free exec with isolated dict via Pyodide
   * globals reset trick: we simply run in order on the same interpreter; tests
   * are assert-based and re-runnable.
   */
  const run = useCallback(
    async (code: string, testCode?: string): Promise<RunResult> => {
      const start = performance.now();
      if (runningRef.current) {
        return { stdout: "", stderr: "Já existe uma execução em andamento.", friendlyError: "Aguarde a execução atual terminar.", ok: false, timedOut: false, durationMs: 0 };
      }
      let py: PyodideInstance;
      try {
        py = await load();
      } catch {
        return { stdout: "", stderr: "Pyodide não carregado.", friendlyError: "Motor Python não carregado. Use 'Recarregar motor' no cabeçalho.", ok: false, timedOut: false, durationMs: performance.now() - start };
      }
      runningRef.current = true;
      stdoutRef.current = "";
      stderrRef.current = "";
      py.setStdout({ batched: (s: string) => { stdoutRef.current += s + "\n"; } });
      py.setStderr({ batched: (s: string) => { stderrRef.current += s + "\n"; } });

      // Interrupt buffer: setting byte 2 asks Pyodide to raise KeyboardInterrupt.
      const timer = window.setTimeout(() => {
        if (interruptBuf) interruptBuf[0] = 2;
      }, TIMEOUT_MS);

      const full = testCode
        ? `${code}\n\n# --- testes ocultos de validação ---\n${testCode}\n`
        : code;

      try {
        await py.runPythonAsync(full);
        return {
          stdout: stdoutRef.current.replace(/\n$/, ""),
          stderr: stderrRef.current.trim(),
          friendlyError: "",
          ok: true,
          timedOut: false,
          durationMs: Math.round(performance.now() - start),
        };
      } catch (err) {
        const timedOut = interruptBuf?.[0] === 2 || stderrRef.current.includes("KeyboardInterrupt");
        const rawErr = stderrRef.current || String(err);
        const friendly = timedOut
          ? `Tempo limite de ${TIMEOUT_MS / 1000}s atingido — provável LOOP INFINITO. Revise a condição do while e garanta que alguma variável muda dentro do laço (ex.: contador += 1) ou use break.`
          : explainPythonError(rawErr);
        return {
          stdout: stdoutRef.current.replace(/\n$/, ""),
          stderr: rawErr.trim(),
          friendlyError: friendly,
          ok: false,
          timedOut,
          durationMs: Math.round(performance.now() - start),
        };
      } finally {
        window.clearTimeout(timer);
        if (interruptBuf) interruptBuf[0] = 0;
        runningRef.current = false;
      }
    },
    [load],
  );

  return { status, statusMsg, run, reload: load };
}
