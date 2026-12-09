import { useCallback, useEffect, useRef, useState } from 'react';
import type { PythonEngineStatus, PythonRunResult } from '../types';
import { translatePythonError } from '../utils/pythonErrors';

interface PendingRun {
  id: string;
  resolve: (result: PythonRunResult) => void;
  timerId: number;
  startedAt: number;
}

const EXECUTION_TIMEOUT_MS = 4500;

export function usePythonRunner() {
  const [status, setStatus] = useState<PythonEngineStatus>('loading');
  const [statusLabel, setStatusLabel] = useState<string>('Carregando motor Python 3...');
  const [pythonVersion, setPythonVersion] = useState<string>('3.12');

  const workerRef = useRef<Worker | null>(null);
  const pendingRef = useRef<PendingRun | null>(null);
  const pythonVersionRef = useRef<string>('3.12');

  const spawnWorker = useCallback(() => {
    if (workerRef.current) {
      workerRef.current.terminate();
      workerRef.current = null;
    }

    setStatus('loading');
    setStatusLabel('Carregando motor Python 3...');

    const worker = new Worker(`${import.meta.env.BASE_URL}pyodide-worker.js`);
    workerRef.current = worker;

    worker.onmessage = (event) => {
      const data = event.data;
      if (!data) return;

      if (data.type === 'status') {
        if (data.status === 'loading') {
          setStatus('loading');
          setStatusLabel(data.message || 'Carregando motor Python 3...');
        } else if (data.status === 'ready') {
          const version = data.version || '3.12';
          pythonVersionRef.current = version;
          setPythonVersion(version);
          setStatus('ready');
          setStatusLabel(`Python ${version} Pronto`);
        } else if (data.status === 'error') {
          setStatus('error');
          setStatusLabel('Erro ao carregar Python 3');
        }
        return;
      }

      if (data.type === 'result') {
        const pending = pendingRef.current;
        if (!pending || pending.id !== data.id) return;

        window.clearTimeout(pending.timerId);
        pendingRef.current = null;
        setStatus('ready');
        setStatusLabel(`Python ${pythonVersionRef.current} Pronto`);

        const res = data.result as PythonRunResult;
        if (!res.ok && !res.didacticExplanation) {
          res.didacticExplanation = translatePythonError(
            res.errorType,
            res.errorMessage,
            res.phase,
            res.lineNumber
          );
        }
        pending.resolve(res);
      }
    };

    worker.onerror = (err) => {
      const pending = pendingRef.current;
      if (pending) {
        window.clearTimeout(pending.timerId);
        pendingRef.current = null;
        pending.resolve({
          ok: false,
          phase: 'engine',
          stdout: '',
          stderr: '',
          errorType: 'WorkerCrash',
          errorMessage: err.message || 'Erro inesperado no Web Worker Python.',
          didacticExplanation:
            'O ambiente Python precisou ser reiniciado. Tente executar o código novamente.',
          durationMs: Date.now() - pending.startedAt,
        });
      }
      setStatus('error');
      setStatusLabel('Reiniciando Python 3...');
    };

    worker.postMessage({ type: 'init' });
  }, []);

  useEffect(() => {
    spawnWorker();
    return () => {
      if (pendingRef.current) {
        window.clearTimeout(pendingRef.current.timerId);
        pendingRef.current = null;
      }
      if (workerRef.current) {
        workerRef.current.terminate();
        workerRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stopExecution = useCallback(() => {
    const pending = pendingRef.current;
    if (pending) {
      window.clearTimeout(pending.timerId);
      pendingRef.current = null;
      pending.resolve({
        ok: false,
        phase: 'timeout',
        stdout: '',
        stderr: '',
        errorType: 'InterruptedError',
        errorMessage: 'Execução interrompida pelo usuário.',
        didacticExplanation:
          'Execução interrompida manualmente. Verifique se há um laço while sem condição de parada.',
        durationMs: Date.now() - pending.startedAt,
      });
    }
    spawnWorker();
  }, [spawnWorker]);

  const runPython = useCallback(
    (code: string, options?: { testCode?: string; predictedOutput?: string }): Promise<PythonRunResult> => {
      return new Promise((resolve) => {
        if (!workerRef.current) {
          spawnWorker();
        }

        if (pendingRef.current) {
          window.clearTimeout(pendingRef.current.timerId);
          pendingRef.current.resolve({
            ok: false,
            phase: 'engine',
            stdout: '',
            stderr: '',
            errorType: 'Cancelled',
            errorMessage: 'Execução anterior substituída por nova execução.',
            durationMs: 0,
          });
          pendingRef.current = null;
        }

        const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        const startedAt = Date.now();

        setStatus('running');
        setStatusLabel('Executando Python...');

        const timerId = window.setTimeout(() => {
          const active = pendingRef.current;
          if (!active || active.id !== id) return;
          pendingRef.current = null;

          // Terminate frozen worker and respawn fresh one automatically
          spawnWorker();

          active.resolve({
            ok: false,
            phase: 'timeout',
            stdout: '',
            stderr: '',
            errorType: 'TimeoutError',
            errorMessage: `Tempo limite excedido (${EXECUTION_TIMEOUT_MS / 1000}s). Possível loop infinito.`,
            didacticExplanation: translatePythonError('TimeoutError', undefined, 'timeout'),
            durationMs: EXECUTION_TIMEOUT_MS,
          });
        }, EXECUTION_TIMEOUT_MS);

        pendingRef.current = { id, resolve, timerId, startedAt };

        workerRef.current?.postMessage({
          type: 'run',
          id,
          code,
          testCode: options?.testCode || '',
          predictedOutput: options?.predictedOutput,
        });
      });
    },
    [spawnWorker]
  );

  return {
    status,
    statusLabel,
    pythonVersion,
    runPython,
    stopExecution,
    reloadEngine: spawnWorker,
  };
}
