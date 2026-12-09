# PyClinic Lab — Engenharia Clínica & Lógica de Programação

Aplicação web educacional offline-first com execução real de **Python 3.12 (Pyodide)** no navegador, metodologia anti-trava em 4 degraus, flashcards com repetição espaçada e simulador CMMS hospitalar.

## Rodando localmente

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
```

A saída estática é gerada em `dist/`.

## Deploy na Cloudflare Pages (via GitHub)

- **Framework preset**: `Vite`
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Node version** (opcional): `20` ou superior
