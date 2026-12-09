/* Pyodide Web Worker - Executes real Python 3.12 off the main thread */
const PYODIDE_BASE_URL = 'https://cdn.jsdelivr.net/pyodide/v0.27.2/full/';

let pyodide = null;
let initializing = false;

async function initPyodide() {
  if (pyodide || initializing) return;
  initializing = true;
  try {
    self.postMessage({ type: 'status', status: 'loading', message: 'Carregando motor Python 3...' });
    importScripts(PYODIDE_BASE_URL + 'pyodide.js');
    pyodide = await self.loadPyodide({
      indexURL: PYODIDE_BASE_URL,
    });

    const pyVersion = pyodide.runPython(`
import sys
f"{sys.version_info.major}.{sys.version_info.minor}"
`);
    self.postMessage({
      type: 'status',
      status: 'ready',
      version: pyVersion,
      message: `Python ${pyVersion} Pronto`,
    });
  } catch (err) {
    self.postMessage({
      type: 'status',
      status: 'error',
      message: err instanceof Error ? err.message : 'Falha ao carregar o Pyodide via CDN.',
    });
  } finally {
    initializing = false;
  }
}

self.onmessage = async (event) => {
  const data = event.data;
  if (!data) return;

  if (data.type === 'init') {
    await initPyodide();
    return;
  }

  if (data.type === 'run') {
    const { id, code, testCode, predictedOutput } = data;
    if (!pyodide) {
      await initPyodide();
      if (!pyodide) {
        self.postMessage({
          type: 'result',
          id,
          result: {
            ok: false,
            phase: 'engine',
            stdout: '',
            stderr: '',
            errorType: 'EngineUnavailable',
            errorMessage: 'Motor Python 3 ainda não está carregado. Verifique sua conexão na primeira carga.',
            durationMs: 0,
          },
        });
        return;
      }
    }

    const start = performance.now();
    try {
      pyodide.globals.set('__student_code__', code || '');
      pyodide.globals.set('__test_code__', testCode || '');
      pyodide.globals.set('__predicted_output__', predictedOutput ?? null);

      const rawJson = pyodide.runPython(`
import sys, io, json, traceback, contextlib

def __pyclinic_execute(student_code, test_code, predicted_output):
    stdout_buf = io.StringIO()
    stderr_buf = io.StringIO()
    namespace = {"__name__": "__main__"}

    def _blocked_input(prompt=""):
        raise RuntimeError("input() interativo desabilitado na bancada automatizada. Use as variáveis ou parâmetros definidos no exercício.")

    namespace["input"] = _blocked_input

    # Phase 1: Compile & Run student code
    try:
        compiled = compile(student_code, "<bancada.py>", "exec")
        with contextlib.redirect_stdout(stdout_buf), contextlib.redirect_stderr(stderr_buf):
            exec(compiled, namespace)
    except BaseException as exc:
        tb_list = traceback.extract_tb(exc.__traceback__)
        line_no = getattr(exc, "lineno", None)
        if line_no is None:
            for frame in reversed(tb_list):
                if frame.filename == "<bancada.py>":
                    line_no = frame.lineno
                    break
        return json.dumps({
            "ok": False,
            "phase": "execution",
            "stdout": stdout_buf.getvalue(),
            "stderr": stderr_buf.getvalue(),
            "errorType": type(exc).__name__,
            "errorMessage": str(exc),
            "lineNumber": line_no,
            "traceback": traceback.format_exc(),
        })

    # Capture student stdout for Type A / test validation
    namespace["__captured_stdout__"] = stdout_buf.getvalue()
    namespace["__predicted_output__"] = predicted_output

    # Phase 2: Validation tests (if provided)
    if test_code and test_code.strip():
        try:
            compiled_tests = compile(test_code, "<validacao_bancada.py>", "exec")
            with contextlib.redirect_stdout(stdout_buf), contextlib.redirect_stderr(stderr_buf):
                exec(compiled_tests, namespace)
        except BaseException as exc:
            line_no = getattr(exc, "lineno", None)
            return json.dumps({
                "ok": False,
                "phase": "validation",
                "stdout": stdout_buf.getvalue(),
                "stderr": stderr_buf.getvalue(),
                "errorType": type(exc).__name__,
                "errorMessage": str(exc),
                "lineNumber": line_no,
                "traceback": traceback.format_exc(),
            })

    return json.dumps({
        "ok": True,
        "phase": "validation" if (test_code and test_code.strip()) else "execution",
        "stdout": stdout_buf.getvalue(),
        "stderr": stderr_buf.getvalue(),
    })

__pyclinic_execute(__student_code__, __test_code__, __predicted_output__)
`);

      const parsed = JSON.parse(rawJson);
      parsed.durationMs = Math.round(performance.now() - start);
      self.postMessage({ type: 'result', id, result: parsed });
    } catch (err) {
      self.postMessage({
        type: 'result',
        id,
        result: {
          ok: false,
          phase: 'engine',
          stdout: '',
          stderr: '',
          errorType: 'WorkerError',
          errorMessage: err instanceof Error ? err.message : String(err),
          durationMs: Math.round(performance.now() - start),
        },
      });
    }
  }
};
