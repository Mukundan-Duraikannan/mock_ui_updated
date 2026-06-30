# CogniFlow — Enterprise Project Governance Platform

Separated into individual React components, each with its own CSS file, plus 3 logins only: **CEO**, **Project Manager**, **Employee** (Delivery Manager and Finance roles removed as requested).

## Folder structure

```
cogniflow/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                 # React entry point
    ├── App.jsx                  # Top-level app shell / router (page switch)
    ├── data/
    │   └── index.js             # All mock data: USERS, PROJECTS, EMPLOYEES, etc.
    ├── components/
    │   ├── utils.jsx            # Shared helpers: fmt, pct, badges, DonutChart, ProgressRing
    │   ├── Login.jsx            # Login screen (3 roles)
    │   ├── Sidebar.jsx          # Left nav sidebar
    │   └── Topbar.jsx           # Top header bar
    ├── pages/
    │   ├── ExecDashboard.jsx        # CEO home
    │   ├── ManagerDashboard.jsx     # PM home
    │   ├── EmployeeDashboard.jsx    # Employee home
    │   ├── ProjectPortfolio.jsx
    │   ├── ProjectLifecycle.jsx
    │   ├── ProjectHealth.jsx
    │   ├── ResourceAllocation.jsx
    │   ├── ResourceUtilization.jsx
    │   ├── BenchManagement.jsx
    │   ├── LeaveManagement.jsx
    │   ├── DeliveryRisk.jsx
    │   ├── TimesheetModule.jsx
    │   ├── NotificationsPage.jsx
    │   ├── ReportsPage.jsx
    │   └── AICopilot.jsx
    └── styles/
        ├── globals.css          # CSS variables, resets, app shell, animations
        ├── Login.css            # Login page only
        ├── Sidebar.css          # Sidebar only
        ├── Topbar.css           # Topbar only
        └── shared.css           # Cards, tables, badges, buttons, forms, etc.
                                   (used across many pages)
```

## What changed vs the original single-file version

- **3 logins only**: `ceo`, `pm` (Project Manager), `emp` (Employee). The Delivery Manager (`dm`) and Finance (`fin`) roles and their dashboards/nav have been removed.
- Every section that was previously a function inside one giant `<script type="text/babel">` block is now its own `.jsx` file under `src/pages/` or `src/components/`.
- All inline `<style>` CSS has been split: structural/global styles in `globals.css`, reusable card/table/badge/form/etc. styles in `shared.css`, and page-specific UI (Login, Sidebar, Topbar) each got their own CSS file.
- Shared chart/format helpers (`fmt`, `pct`, `healthBadge`, `statusBadge`, `riskBadge`, `DonutChart`, `ProgressRing`) live in `src/components/utils.jsx` so every page can import only what it needs.
- All mock data (`PROJECTS`, `EMPLOYEES`, `MILESTONES`, `RISKS`, `TIMESHEETS`, `NOTIFICATIONS`, `REPORTS`, `AI_SUGGESTIONS`, `AI_RESPONSES`, `NAV`, `PAGE_TITLES`) lives in `src/data/index.js`.

## Running it

```bash
npm install
npm run dev
```

Then open the printed local URL. Demo logins:

| Role | Email | Password |
|---|---|---|
| CEO | arjun@cogniflow.ai | ceo123 |
| Project Manager | rahul@cogniflow.ai | pm123 |
| Employee | kavya@cogniflow.ai | emp123 |
