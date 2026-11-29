# Documentação e Diretrizes - Landing Page Ana Luiza Ribeiro Nutricionista

## 1. Visão Geral do Projeto
- **Público/Cliente**: Ana Luiza Ribeiro - Nutricionista (atendimento presencial em Belo Horizonte/MG e online para todo o Brasil/exterior).
- **Abordagem**: Nutrição comportamental, humanizada, integrativa, sem terrorismo nutricional e focada em sustentabilidade e saúde real.
- **Stack Tecnológico**:
  - React 19 + TypeScript
  - Vite 8
  - Tailwind CSS v4 (`@tailwindcss/vite`)
  - Framer Motion / Motion
  - React Router DOM v7
  - Lucide React (ícones)
  - Oxlint

---

## 2. Identidade Visual & Design System (Tokens Oficiais)

### 2.1 Paleta de Cores e Classes Tailwind
Todas as cores foram formalizadas no tema do Tailwind (`src/index.css`) e no módulo de design tokens (`src/design-system/tokens.ts`).
**Nunca use hexadecimais arbitrários como `text-[#284d2c]` ou `bg-[#efe9d2]`. Use sempre os tokens:**

| Nome Oficial | Hex | Tailwind Text | Tailwind BG | Tailwind Border |
| :--- | :--- | :--- | :--- | :--- |
| **Couve** (Primária / Leitura / Destaque) | `#284D2C` | `text-brand-couve` | `bg-brand-couve` | `border-brand-couve` |
| **Oliva** (Secundária / Natureza) | `#5E6B1E` | `text-brand-oliva` | `bg-brand-oliva` | `border-brand-oliva` |
| **Aveia** (Sand / Fundo de Seções) | `#EFE9D2` | `text-brand-aveia` | `bg-brand-aveia` | `border-brand-aveia` |
| **Mexerica** (Laranja Solar / CTAs de Ação) | `#E85900` | `text-brand-mexerica` | `bg-brand-mexerica` | `border-brand-mexerica` |
| **Carambola** (Amarelo Ouro / Detalhes) | `#C4B818` | `text-brand-carambola` | `bg-brand-carambola` | `border-brand-carambola` |
| **Goiaba** (Rosa Blush / Acolhimento) | `#EEA4C2` | `text-brand-goiaba` | `bg-brand-goiaba` | `border-brand-goiaba` |
| **Mirtilo** (Azul Clínico / Métricas & Selos) | `#48679D` | `text-brand-mirtilo` | `bg-brand-mirtilo` | `border-brand-mirtilo` |
| **Creme** (Fundo base suave) | `#FAF8F2` | `text-brand-creme` | `bg-brand-creme` | `border-brand-creme` |

*Suporte a opacidades integrado*: `bg-brand-couve/10`, `text-brand-oliva/80`, `border-brand-aveia/40`.

### 2.2 Tipografia Oficial
- `font-charles`: Charles Rosie (`Charles_Rosie.otf`) - Títulos de impacto e display.
- `font-nouva`: Maxima Nouva - Parágrafos, botões e corpo do site.
- `font-mairo`: Mairo - Acentos gráficos e detalhes.
- `font-austral`: Austral Slab Rough - Elementos rústicos/artesanais.

### 2.3 Motion Presets (Framer Motion)
Disponíveis para importação em `src/design-system`:
```tsx
import { motionPresets } from '../design-system'

<motion.div {...motionPresets.fadeInUp} />
```

---

## 3. Infraestrutura & Dockerização

A aplicação pode ser executada de duas formas:

### 3.1 Desenvolvimento Local Tradicional (Rápido / HMR)
```bash
npm install
npm run dev
```

### 3.2 Execução via Docker (Ambientes Isolados)
Configurado com `Dockerfile`, `Dockerfile.dev`, `docker-compose.yml` e `nginx.conf`:

- **Subir ambiente de Desenvolvimento (com Hot-Reload)**:
  ```bash
  docker compose up app-dev
  ```
  Acessível em: `http://localhost:5173`

- **Subir ambiente de Produção (compilado com Nginx Alpine < 30MB + gzip + cache)**:
  ```bash
  docker compose up --build app-prod
  ```
  Acessível em: `http://localhost:8080`

---

## 4. Estrutura de Rotas e Páginas
- `/` e `/inicio`: `LandingPage.tsx`
- `/ebooks` e `/materiais`: `EbooksPage.tsx`
- Redirecionamento 404 para `/`.

---

## 5. Regras para Futuros Agentes e Desenvolvedores
1. **Zero hexadecimais inline**: Sempre use os tokens da marca (`text-brand-couve`, `bg-brand-aveia`, etc.).
2. **Preservar a fidelidade visual**: Qualquer novo componente deve honrar as fontes `Charles Rosie` para títulos e `Maxima Nouva` para textos.
3. **Não alterar conteúdo/estilo sem solicitação**: Toda refatoração deve passar por teste de regressão visual e build limpo (`npm run build`).
