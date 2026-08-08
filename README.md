# Ledgerly - AI-powered tax platform prototype

## Run locally

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173)

## Folder structure

```
.
├── DEMO_SCRIPT.md
├── README.md
├── index.html
├── package.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vercel.json
├── vite.config.ts
└── src
    ├── App.tsx
    ├── AppContent.tsx
    ├── main.tsx
    ├── mockData.ts
    ├── styles.css
    ├── types.ts
    ├── vite-env.d.ts
    ├── components
    │   ├── AppShell.tsx
    │   ├── Sidebar.tsx
    │   ├── Toast.tsx
    │   ├── Topbar.tsx
    │   ├── ui.tsx
    │   └── pages
    │       ├── ClientPortal.tsx
    │       ├── Collaboration.tsx
    │       ├── Dashboard.tsx
    │       ├── Documents.tsx
    │       ├── FieldStates.tsx
    │       ├── Queue.tsx
    │       ├── ReturnStatus.tsx
    │       ├── Review.tsx
    │       ├── RoleAccess.tsx
    │       └── WorkspaceLibrary.tsx
    └── hooks
        └── useAppState.ts
```

## What is real

- Hash-based routing with browser back/forward support
- Role-based navigation filtering and context switching
- Shared return progress synced across client portal, status page, and review ring
- Dashboard prioritization filters, queue tabs, collaboration thread switching
- Workspace search/filter over 180 generated documents with selectable detail panel
- AI accept/correct with decision history; source trail and evidence highlighting
- Field state badges integrated into the review workspace

## What is simulated

- Clients, returns, tax amounts, documents, OCR, calculations, and AI responses (hardcoded mock data)
- Authentication, document storage, messaging backend, and tax engine
- Help center, notifications, and activity feed (toast-only stubs)

## Design decisions

Ledgerly uses a calm, high-density CPA workspace—not a decorative AI interface. AI is an explicitly labeled assistant panel; its output is never the only source of truth. The return review preserves the chain from tax field to source document and retains decision history after a CPA accepts or changes a result. Role switching adapts the same shell for clients, preparers, and admins without splintering into separate products.
