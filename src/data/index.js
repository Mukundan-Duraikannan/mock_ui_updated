// ─── USERS (CEO, Project Manager, Employee only) ───────────────
export const USERS = {
  ceo: { id: 'ceo', name: 'Arjun Mehta',  role: 'CEO / Executive',  email: 'arjun@cogniflow.ai',  pass: 'ceo123', color: '#6366f1', initials: 'AM' },
  pm:  { id: 'pm',  name: 'Rahul Sharma', role: 'Project Manager',  email: 'rahul@cogniflow.ai',  pass: 'pm123',  color: '#10b981', initials: 'RS' },
  emp: { id: 'emp', name: 'Kavya Reddy',  role: 'Employee',         email: 'kavya@cogniflow.ai',  pass: 'emp123', color: '#f59e0b', initials: 'KR' },
};

export const PROJECTS = [
  { id: 'NES-001', name: 'HR AI Assistant',    customer: 'Nesto',        pm: 'Rahul Sharma', dm: 'Priya Nair', type: 'Customer Project',    status: 'Active',   priority: 'High',   health: 'green',  budget: 4500000, consumed: 2200000, start: '2026-01-15', end: '2026-07-30', progress: 62, team: 6,  billing: 'Fixed Cost' },
  { id: 'TCS-002', name: 'ERP Modernization',  customer: 'TCS India',    pm: 'Anil Kumar',   dm: 'Priya Nair', type: 'Customer Project',    status: 'Active',   priority: 'High',   health: 'yellow', budget: 8000000, consumed: 5100000, start: '2025-10-01', end: '2026-08-31', progress: 58, team: 12, billing: 'T&M' },
  { id: 'INT-003', name: 'CogniFlow Platform', customer: 'Internal',     pm: 'Rahul Sharma', dm: 'Priya Nair', type: 'Product Development', status: 'Active',   priority: 'High',   health: 'green',  budget: 2000000, consumed: 800000,  start: '2026-02-01', end: '2026-12-31', progress: 35, team: 8,  billing: 'Internal' },
  { id: 'ZOM-004', name: 'Logistics Tracker',  customer: 'ZoomFreight', pm: 'Sunita Rao',   dm: 'Priya Nair', type: 'Customer Project',    status: 'Active',   priority: 'Medium', health: 'red',    budget: 1500000, consumed: 1300000, start: '2025-09-01', end: '2026-05-31', progress: 88, team: 4,  billing: 'Retainer' },
  { id: 'PRE-005', name: 'AI Chatbot POC',     customer: 'MediCare Corp',pm: 'Rahul Sharma', dm: 'Priya Nair', type: 'Presales',            status: 'Planning', priority: 'Medium', health: 'green',  budget: 200000,  consumed: 50000,   start: '2026-06-01', end: '2026-07-15', progress: 20, team: 2,  billing: 'Fixed Cost' },
  { id: 'SUP-006', name: 'Nesto Support',      customer: 'Nesto',        pm: 'Anil Kumar',   dm: 'Priya Nair', type: 'Support',             status: 'Active',   priority: 'Low',    health: 'green',  budget: 600000,  consumed: 210000,  start: '2026-01-01', end: '2026-12-31', progress: 35, team: 2,  billing: 'Retainer' },
];

export const EMPLOYEES = [
  { id: 'E001', name: 'Kavya Reddy',   role: 'Senior Developer',   dept: 'Engineering',    skills: ['React','Node.js','TypeScript'],  utilization: 92,  status: 'Billable', project: 'NES-001', manager: 'Rahul Sharma', avatar: '#f59e0b' },
  { id: 'E002', name: 'Aditya Kumar',  role: 'Full Stack Developer',dept: 'Engineering',    skills: ['Angular','Java','PostgreSQL'],    utilization: 100, status: 'Billable', project: 'TCS-002', manager: 'Anil Kumar',  avatar: '#6366f1' },
  { id: 'E003', name: 'Sneha Patel',   role: 'QA Engineer',         dept: 'Quality',        skills: ['Selenium','Jest','Cypress'],      utilization: 75,  status: 'Billable', project: 'NES-001', manager: 'Rahul Sharma', avatar: '#10b981' },
  { id: 'E004', name: 'Rohan Mishra',  role: 'UI/UX Designer',      dept: 'Design',         skills: ['Figma','React','CSS'],            utilization: 50,  status: 'Internal', project: 'INT-003', manager: 'Rahul Sharma', avatar: '#ec4899' },
  { id: 'E005', name: 'Divya Singh',   role: 'DevOps Engineer',     dept: 'Infrastructure', skills: ['Docker','K8s','Azure'],           utilization: 40,  status: 'Bench',    project: '—',       manager: 'Priya Nair',  avatar: '#8b5cf6' },
  { id: 'E006', name: 'Karthik Nair',  role: 'Data Engineer',       dept: 'Analytics',      skills: ['Python','Spark','Azure ML'],      utilization: 20,  status: 'Bench',    project: '—',       manager: 'Priya Nair',  avatar: '#06b6d4' },
  { id: 'E007', name: 'Meera Joshi',   role: 'Senior Developer',    dept: 'Engineering',    skills: ['React','Python','FastAPI'],       utilization: 85,  status: 'Billable', project: 'ZOM-004', manager: 'Sunita Rao',  avatar: '#f97316' },
  { id: 'E008', name: 'Praveen Rao',   role: 'Business Analyst',    dept: 'Delivery',       skills: ['JIRA','Confluence','Analytics'],  utilization: 110, status: 'Billable', project: 'TCS-002', manager: 'Anil Kumar',  avatar: '#ef4444' },
];

export const MILESTONES = [
  { name: 'Requirements & Discovery', project: 'NES-001', status: 'done',    pct: 100, due: '2026-02-15' },
  { name: 'System Architecture',      project: 'NES-001', status: 'done',    pct: 100, due: '2026-03-01' },
  { name: 'Backend API Development',  project: 'NES-001', status: 'active',  pct: 70,  due: '2026-06-30' },
  { name: 'Frontend Development',     project: 'NES-001', status: 'active',  pct: 55,  due: '2026-07-10' },
  { name: 'Integration & Testing',    project: 'NES-001', status: 'pending', pct: 20,  due: '2026-07-20' },
  { name: 'UAT & Go-Live',            project: 'NES-001', status: 'pending', pct: 0,   due: '2026-07-30' },
];

export const RISKS = [
  { project: 'TCS-002', title: 'Customer sign-off delay on Phase 2',   level: 'High',   owner: 'Anil Kumar',   raised: '2026-06-10' },
  { project: 'ZOM-004', title: 'Budget overrun — 87% consumed',         level: 'High',   owner: 'Sunita Rao',   raised: '2026-06-15' },
  { project: 'NES-001', title: 'Senior developer bandwidth constraint', level: 'Medium', owner: 'Rahul Sharma', raised: '2026-06-18' },
  { project: 'TCS-002', title: 'Azure infra provisioning dependency',   level: 'Medium', owner: 'Priya Nair',   raised: '2026-06-20' },
  { project: 'PRE-005', title: 'Client decision timeline unclear',      level: 'Low',    owner: 'Rahul Sharma', raised: '2026-06-22' },
];

export const TIMESHEETS = [
  { id: 'TS-2026-287', employee: 'Kavya Reddy',  project: 'NES-001', week: 'Jun 23–29', hours: 38, status: 'Pending',  submitted: '2026-06-28' },
  { id: 'TS-2026-286', employee: 'Aditya Kumar', project: 'TCS-002', week: 'Jun 23–29', hours: 40, status: 'Approved', submitted: '2026-06-27' },
  { id: 'TS-2026-285', employee: 'Sneha Patel',  project: 'NES-001', week: 'Jun 23–29', hours: 36, status: 'Pending',  submitted: '2026-06-28' },
  { id: 'TS-2026-284', employee: 'Rohan Mishra', project: 'INT-003', week: 'Jun 23–29', hours: 32, status: 'Rejected', submitted: '2026-06-26' },
  { id: 'TS-2026-283', employee: 'Meera Joshi',  project: 'ZOM-004', week: 'Jun 23–29', hours: 40, status: 'Approved', submitted: '2026-06-27' },
  { id: 'TS-2026-282', employee: 'Praveen Rao',  project: 'TCS-002', week: 'Jun 23–29', hours: 40, status: 'Pending',  submitted: '2026-06-28' },
];

export const NOTIFICATIONS = [
  { id: 1, type: 'warning',   icon: '⚠️', color: 'rgba(245,158,11,.15)',  title: 'Timesheet Pending Reminder',  desc: '3 employees have not submitted timesheets for Week 26.',    time: '2 hours ago',  unread: true  },
  { id: 2, type: 'risk',      icon: '🔴', color: 'rgba(239,68,68,.1)',    title: 'Budget Alert — ZOM-004',      desc: 'Logistics Tracker project has consumed 87% of PO budget.', time: '5 hours ago',  unread: true  },
  { id: 3, type: 'milestone', icon: '🚩', color: 'rgba(99,102,241,.15)', title: 'Milestone Due This Week',     desc: 'Integration & Testing milestone due June 30, 2026.',       time: '1 day ago',    unread: true  },
  { id: 4, type: 'bench',     icon: '💺', color: 'rgba(6,182,212,.15)',   title: 'Bench Alert',                 desc: 'Divya Singh and Karthik Nair have been on bench for 18 days.',time: '2 days ago', unread: false },
  { id: 5, type: 'approval',  icon: '✅', color: 'rgba(16,185,129,.15)', title: 'Timesheet Approved',          desc: 'Your timesheet for Week 25 has been approved by Rahul Sharma.',time: '3 days ago',unread: false },
  { id: 6, type: 'po',        icon: '📄', color: 'rgba(139,92,246,.15)', title: 'PO Expiry Warning',           desc: 'PO-3423 (Nesto) expires in 30 days. Please initiate renewal.',time: '4 days ago', unread: false },
];

export const REPORTS = [
  { name: 'Timesheet Summary',        desc: 'Weekly & monthly timesheet by employee/project', icon: '🕒', color: 'rgba(59,130,246,.15)' },
  { name: 'Resource Utilization',     desc: 'Billable vs bench vs internal breakdown',        icon: '👥', color: 'rgba(16,185,129,.15)' },
  { name: 'Project Health Report',    desc: 'Green/yellow/red status across all projects',    icon: '📊', color: 'rgba(99,102,241,.15)' },
  { name: 'Budget vs Actuals',        desc: 'PO value, consumed, and remaining by project',  icon: '💰', color: 'rgba(245,158,11,.15)' },
  { name: 'Customer-wise Delivery',   desc: 'Projects, revenue, and status by customer',     icon: '🏢', color: 'rgba(6,182,212,.15)' },
  { name: 'Delivery Risk Register',   desc: 'Active risks with severity and ownership',      icon: '⚠️', color: 'rgba(239,68,68,.1)' },
  { name: 'Bench Management',         desc: 'Idle resources with skills and availability',   icon: '💺', color: 'rgba(249,115,22,.15)' },
  { name: 'Revenue Forecast',         desc: 'Projected revenue based on pipeline and actuals',icon: '📈', color: 'rgba(236,72,153,.15)' },
];

export const AI_SUGGESTIONS = [
  'Which projects are at risk?',
  'Who is under-utilized?',
  'Summarize this week delivery',
  'Suggest QA resources',
  'Budget overrun forecast',
  'Bench rotation plan',
];

export const AI_RESPONSES = {
  'which projects are at risk': `📊 **3 projects need attention:**

🔴 **ZOM-004 — Logistics Tracker** (CRITICAL)
Budget consumed: 87% | Timeline: overdue | Recommended: Immediate escalation to delivery head.

🟡 **TCS-002 — ERP Modernization** (RISK)
Customer sign-off delayed 12 days | 2 pending approvals blocking phase 2 delivery.

🟡 **NES-001 — HR AI Assistant** (WATCH)
Developer bandwidth at 92% utilization | Buffer hours 18% remaining.`,

  'who is under-utilized': `👥 **2 employees are on bench:**

• **Divya Singh** — DevOps Engineer (18 days bench)
  Skills: Docker, Kubernetes, Azure | Available now
  → Recommend: Assign to PRE-005 infra setup

• **Karthik Nair** — Data Engineer (18 days bench)
  Skills: Python, Spark, Azure ML | Available now
  → Recommend: Assign to INT-003 analytics module

⚠️ **Praveen Rao** is at 110% — immediate reallocation needed.`,

  'summarize this week delivery': `📋 **Week 26 Delivery Summary (Jun 23–29):**

✅ 5/6 timesheets submitted (83%)
✅ Milestone: Backend APIs 70% complete (on track)
⚠️ ZOM-004 at critical budget threshold
✅ NES-001 frontend progressing well
🔴 TCS-002 customer approval still pending — 12 days delayed

Overall team utilization: **82%** | Bench: **10%**`,

  default: `🤖 I've analyzed your project data. Here's what I found:

• **48 total projects** across 6 customers
• **Overall utilization: 84%** — healthy range
• **2 projects at critical risk** requiring immediate action
• **Revenue forecast Q3: ₹4.2 Cr** (12% above target)

Would you like a detailed drill-down on any specific area?`,
};

// ─── NAV CONFIG ─────────────────────────────────────────────────
export const NAV = {
  ceo: [
    { group: 'Overview',      items: [{ key: 'exec-dash', label: 'Executive Dashboard', icon: '📊' }, { key: 'reports', label: 'Reports', icon: '📈' }] },
    { group: 'Delivery',      items: [{ key: 'portfolio', label: 'Project Portfolio', icon: '📁' }, { key: 'health', label: 'Project Health', icon: '💚' }, { key: 'risks', label: 'Delivery Risks', icon: '⚠️' }] },
    { group: 'Resources',     items: [{ key: 'utilization', label: 'Utilization', icon: '👥' }, { key: 'bench', label: 'Bench Management', icon: '💺' }] },
    { group: 'Intelligence',  items: [{ key: 'ai', label: 'AI Copilot', icon: '🤖' }, { key: 'notif', label: 'Notifications', icon: '🔔', badge: 3 }] },
  ],
  pm: [
    { group: 'Overview',  items: [{ key: 'mgr-dash', label: 'Manager Dashboard', icon: '📊' }] },
    { group: 'Projects',  items: [{ key: 'portfolio', label: 'My Projects', icon: '📁' }, { key: 'lifecycle', label: 'Lifecycle', icon: '🔄' }, { key: 'health', label: 'Health', icon: '💚' }, { key: 'risks', label: 'Risks', icon: '⚠️' }] },
    { group: 'Team',      items: [{ key: 'allocation', label: 'Allocations', icon: '👥' }, { key: 'timesheet', label: 'Timesheets', icon: '⏱️', badge: 3 }, { key: 'leave', label: 'Leaves', icon: '📅' }] },
    { group: 'Intelligence', items: [{ key: 'ai', label: 'AI Copilot', icon: '🤖' }, { key: 'notif', label: 'Notifications', icon: '🔔', badge: 2 }] },
  ],
  emp: [
    { group: 'My Work',  items: [{ key: 'emp-dash', label: 'My Dashboard', icon: '🏠' }, { key: 'timesheet', label: 'My Timesheets', icon: '⏱️', badge: 1 }, { key: 'leave', label: 'My Leaves', icon: '📅' }] },
    { group: 'Projects', items: [{ key: 'portfolio', label: 'My Projects', icon: '📁' }] },
    { group: 'Other',    items: [{ key: 'notif', label: 'Notifications', icon: '🔔', badge: 1 }, { key: 'ai', label: 'AI Assistant', icon: '🤖' }] },
  ],
};

export const PAGE_TITLES = {
  'exec-dash':   'Executive Dashboard',
  'mgr-dash':    'Manager Dashboard',
  'emp-dash':    'My Dashboard',
  'portfolio':   'Project Portfolio',
  'lifecycle':   'Project Lifecycle',
  'allocation':  'Resource Allocation',
  'health':      'Project Health',
  'timesheet':   'Timesheets',
  'utilization': 'Resource Utilization',
  'bench':       'Bench Management',
  'leave':       'Leave Management',
  'risks':       'Delivery Risks',
  'notif':       'Notifications',
  'reports':     'Reports',
  'ai':          'AI Copilot',
};
