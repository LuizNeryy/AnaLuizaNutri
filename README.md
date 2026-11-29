# Ana Luiza Ribeiro — Nutricionista Clínica

Landing Page institucional e Digital Hub de **Ana Luiza Ribeiro (CRN-9 38501)**, nutricionista especializada em Nutrição Clínica, Metabolismo e Terapia Nutricional.

O projeto é focado em acolhimento, ciência descomplicada e sustentabilidade alimentar, com atendimento **100% Online** para todo o Brasil e exterior.

---

## 🛠️ Stack Tecnológico

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion / Motion** (microinterações, fluidez e animações de scroll)
- **React Router DOM v7**
- **Lucide React** (iconografia)
- **Docker & Docker Compose** (ambientes de desenvolvimento e produção com Nginx Alpine)
- **Behold API** (integração do feed do Instagram em tempo real sem servidor intermediário)

---

## 🎨 Identidade Visual & Design System

Todas as cores da marca são formalizadas através dos design tokens (`src/design-system/tokens.ts` e `@theme` em `src/index.css`).

| Nome Oficial | Hex | Tailwind Text | Tailwind BG | Aplicação Principal |
| :--- | :--- | :--- | :--- | :--- |
| **Couve** | `#284D2C` | `text-brand-couve` | `bg-brand-couve` | Cor primária, leitura, títulos e rodapé |
| **Oliva** | `#5E6B1E` | `text-brand-oliva` | `bg-brand-oliva` | Cor secundária, botões, natureza e acolhimento |
| **Aveia** | `#EFE9D2` | `text-brand-aveia` | `bg-brand-aveia` | Fundo quente de seções, contrastes e cards |
| **Mexerica** | `#E85900` | `text-brand-mexerica` | `bg-brand-mexerica` | Laranja solar, CTAs principais e destaques |
| **Carambola** | `#C4B818` | `text-brand-carambola` | `bg-brand-carambola` | Amarelo ouro para selos, checks e detalhes |
| **Goiaba** | `#EEA4C2` | `text-brand-goiaba` | `bg-brand-goiaba` | Rosa blush para acolhimento e projeto social |
| **Mirtilo** | `#48679D` | `text-brand-mirtilo` | `bg-brand-mirtilo` | Azul clínico para áreas de atuação e dados |
| **Creme** | `#FAF8F2` | `text-brand-creme` | `bg-brand-creme` | Fundo base suave da aplicação |

### Tipografia Oficial
- **Display / Títulos de Impacto**: `Charles Rosie` (`font-charles` / `font-editorial-serif`)
- **Corpo & Parágrafos**: `Maxima Nouva` (`font-nouva` / `font-sans`)
- **Acentos Gráficos & Rústicos**: `Mairo` e `Austral Slab Rough`

---

## 📂 Estrutura de Rotas e Páginas

- `/` e `/inicio`: `LandingPage.tsx` — Apresentação completa, áreas clínicas, passo a passo, planos Bento Grid, feed do Instagram e FAQ.
- `/ebooks` e `/materiais`: `EbooksPage.tsx` — Hub de e-books e materiais educativos.

---

## 🚀 Como Executar

### 1. Desenvolvimento Local Tradicional (Rápido com HMR)
```bash
# Instalar dependências
npm install

# Subir servidor local
npm run dev
```
Acesse: `http://localhost:5173`

### 2. Execução via Docker (Ambientes Isolados)

- **Modo Desenvolvimento (com Hot-Reload)**:
  ```bash
  docker compose up app-dev
  ```
  Acesse: `http://localhost:5173`

- **Modo Produção (Nginx Alpine otimizado com Gzip e Cache)**:
  ```bash
  docker compose up --build app-prod
  ```
  Acesse: `http://localhost:8080`

---

## 🧪 Scripts de Qualidade e Build

```bash
# Verificação de Tipos e Build de Produção
npm run build

# Análise Estática de Código (Oxlint)
npm run lint

# Preview Local do Build de Produção
npm run preview
```

---

## 📄 Licença e Direitos

© 2026 Ana Luiza Ribeiro. Todos os direitos reservados.
Projetado e desenvolvido sob medida com identidade visual oficial.
