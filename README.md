# Knowledge Base App

A pixel-accurate React + TypeScript + Tailwind CSS implementation of the Worcspace Knowledge Base UI.

---

## Tech Stack

- **React 18** — functional components + hooks
- **TypeScript** — strict typing throughout
- **Tailwind CSS v3** — utility-first styling
- **Vite** — lightning-fast dev server & build tool
- **Lucide React** — icon library

---

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Topbar.tsx               # Top navigation bar (dark navy)
│   │   └── Sidebar.tsx              # Left sidebar with nav sections
│   ├── knowledge-base/
│   │   ├── KnowledgeBasePage.tsx    # Main page (header, grid, pagination)
│   │   ├── KnowledgeBaseGrid.tsx    # 3-column card grid + empty state
│   │   ├── KnowledgeBaseCard.tsx    # Individual KB card with context menu
│   │   └── CreateKnowledgeBaseModal.tsx  # Slide-in drawer for creation
│   └── ui/
│       └── Pagination.tsx           # Pagination with rows-per-page control
├── data/
│   └── mockData.ts                  # Mock knowledge base entries
├── hooks/
│   └── useKnowledgeBase.ts          # State management: search, pagination, CRUD
├── types/
│   └── index.ts                     # TypeScript interfaces
├── App.tsx                          # Root layout
├── main.tsx                         # Entry point
└── index.css                        # Tailwind directives + global styles
```

---

## Getting Started

```bash
# 1. Navigate into the project folder
cd knowledge-base-app

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Type-check + production build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

