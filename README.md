# VetroLine

Sistema de gestão para vidraçarias e esquadrias — Next.js + Supabase + Tailwind, com PWA habilitado.

## Stack

- **Next.js 15** (App Router, TypeScript)
- **Tailwind CSS 3**
- **Supabase** (auth + Postgres)
- **PWA** via Web App Manifest

## Setup

```bash
npm install
cp .env.local.example .env.local   # preencha com suas credenciais
npm run dev
```

Abra <http://localhost:3000> — você cai no `/login`.

> **Sem Supabase configurado?** O login fica em modo "fake" e te leva direto pro dashboard. Útil pra desenvolver UI antes do backend.

## Variáveis de ambiente

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Pegue em: Supabase Dashboard → Project Settings → API.

## Estrutura

```
src/
  app/
    login/              ← tela de login (fora do layout autenticado)
    (app)/              ← grupo de rotas com sidebar + bottom nav
      layout.tsx
      dashboard/
      ordens/
      orcamentos/
      estoque/
      financeiro/
    layout.tsx
    globals.css
    manifest.ts         ← PWA manifest
  components/
    Sidebar.tsx
    MobileNav.tsx
    BrowserBar.tsx
    ScreenTitle.tsx
  lib/
    supabase/
      client.ts
      server.ts
    mock-data.ts
public/
  icon.svg
```

## Próximos passos

- [ ] Criar tabelas no Supabase (`ordens`, `orcamentos`, `estoque`, `financeiro`, `clientes`, `funcionarios`)
- [ ] Substituir `mock-data.ts` por queries reais via `createClient()`
- [ ] Habilitar Row Level Security no Supabase
- [ ] Adicionar middleware de autenticação para rotas `(app)`
- [ ] Geração de PDF de orçamento
- [ ] App nativo opcional via Capacitor (transforma o PWA em app de loja)
