# FinSight Dashboard

FinSight Dashboard is a frontend-only finance dashboard built for an internship screening assignment. It focuses on a polished, realistic dashboard experience with reusable React components, responsive design, role-based UI simulation, interactive charts, local persistence, and thoughtful empty states.

## Overview

The app helps users monitor income, expenses, balance trends, and spending behavior through a clean SaaS-style interface. It uses realistic mock transaction data across multiple months and keeps the experience entirely on the frontend with `localStorage`.

## Features

- Responsive dashboard layout with desktop sidebar and mobile slide-over navigation
- Overview summary cards for balance, income, expenses, and savings rate
- Recharts visualizations for monthly trends, balance movement, and category breakdown
- Insights section with derived financial observations
- Search, filter, and sort support for transactions
- Desktop transaction table and mobile card layout
- Frontend-only role switching between `Viewer` and `Admin`
- Admin actions for adding, editing, and deleting transactions
- Transaction form modal with validation
- Delete confirmation modal
- CSV export for transaction data
- Dark mode toggle with persisted theme preference
- `localStorage` persistence for transactions, role, and theme
- Graceful empty states for missing data and no-result filters
- Reusable components and utility-driven derived metrics

## Tech Stack

- React
- JavaScript
- Vite
- Tailwind CSS
- Recharts
- Lucide React

## Folder Structure

```text
finsight-dashboard/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── components/
    │   ├── CategoryBadge.jsx
    │   ├── ChartCard.jsx
    │   ├── DeleteConfirmModal.jsx
    │   ├── EmptyState.jsx
    │   ├── ExportButton.jsx
    │   ├── InsightCard.jsx
    │   ├── ModalShell.jsx
    │   ├── MonthlyBudgetCard.jsx
    │   ├── QuickStatChips.jsx
    │   ├── RoleSwitcher.jsx
    │   ├── Sidebar.jsx
    │   ├── SummaryCard.jsx
    │   ├── ThemeToggle.jsx
    │   ├── Topbar.jsx
    │   ├── TransactionFilters.jsx
    │   ├── TransactionFormModal.jsx
    │   └── TransactionTable.jsx
    ├── context/
    │   └── DashboardContext.jsx
    ├── data/
    │   └── mockTransactions.js
    ├── sections/
    │   ├── ChartsSection.jsx
    │   ├── InsightsSection.jsx
    │   ├── OverviewSection.jsx
    │   └── TransactionsSection.jsx
    └── utils/
        ├── constants.js
        ├── dashboard.js
        ├── formatters.js
        └── storage.js
```

## Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

## Role Switching

- `Viewer`: can view all dashboard data, charts, insights, and transactions
- `Admin`: can add, edit, and delete transactions through the UI

This is a frontend-only simulation with no authentication or backend. The selected role is stored in `localStorage` so the demo state persists across refreshes.

## State Management

The app uses `React Context + useReducer` for shared dashboard state:

- `transactions`
- `role`
- `theme`

Local UI state is managed with hooks in `App.jsx` for:

- search query
- transaction filters
- sort option
- sidebar visibility
- add/edit modal state
- delete confirmation state

Derived metrics such as totals, monthly summaries, chart data, and insights are computed through reusable utility functions in `src/utils/dashboard.js`.

## Assumptions Made

- Currency is displayed in USD for consistency in the UI
- Monthly budget progress uses a sample static budget target for demonstration
- Mock data is intentionally realistic and spans several months for more meaningful charts
- `localStorage` is the primary persistence layer for transactions, role, and theme
- No authentication, API, or backend integration is included by design

## Screenshots

Add screenshots here before submission:

- `Dashboard overview`
- `Transactions management`
- `Dark mode view`
- `Mobile responsive layout`

## Why This Matches the Internship Assignment

- It is fully frontend-only and uses the requested stack
- The UI is polished, responsive, and demo-ready without being overengineered
- The codebase is modular and organized for readability and maintainability
- It demonstrates practical React state handling, reusable components, and utility-driven logic
- It includes realistic dashboard workflows: insights, charts, filtering, role simulation, CRUD modals, and persistence
