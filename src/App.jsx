import React, { useState } from 'react';
import './styles/globals.css';
import './styles/shared.css';

import { USERS } from './data/index.js';

import Login from './components/Login.jsx';
import Sidebar from './components/Sidebar.jsx';
import Topbar from './components/Topbar.jsx';

import ExecDashboard from './pages/ExecDashboard.jsx';
import ManagerDashboard from './pages/ManagerDashboard.jsx';
import EmployeeDashboard from './pages/EmployeeDashboard.jsx';
import ProjectPortfolio from './pages/ProjectPortfolio.jsx';
import ProjectLifecycle from './pages/ProjectLifecycle.jsx';
import ResourceAllocation from './pages/ResourceAllocation.jsx';
import ProjectHealth from './pages/ProjectHealth.jsx';
import TimesheetModule from './pages/TimesheetModule.jsx';
import ResourceUtilization from './pages/ResourceUtilization.jsx';
import BenchManagement from './pages/BenchManagement.jsx';
import LeaveManagement from './pages/LeaveManagement.jsx';
import DeliveryRisk from './pages/DeliveryRisk.jsx';
import NotificationsPage from './pages/NotificationsPage.jsx';
import ReportsPage from './pages/ReportsPage.jsx';
import AICopilot from './pages/AICopilot.jsx';

const DEFAULT_PAGE = {
  ceo: 'exec-dash',
  pm: 'mgr-dash',
  emp: 'emp-dash',
};

export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState('');

  const handleLogin = (roleKey) => {
    const u = USERS[roleKey];
    setUser(u);
    setPage(DEFAULT_PAGE[roleKey]);
  };

  const handleLogout = () => {
    setUser(null);
    setPage('');
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  const renderPage = () => {
    switch (page) {
      case 'exec-dash':   return <ExecDashboard />;
      case 'mgr-dash':    return <ManagerDashboard user={user} />;
      case 'emp-dash':    return <EmployeeDashboard user={user} />;
      case 'portfolio':   return <ProjectPortfolio />;
      case 'lifecycle':   return <ProjectLifecycle />;
      case 'allocation':  return <ResourceAllocation />;
      case 'health':      return <ProjectHealth />;
      case 'timesheet':   return <TimesheetModule user={user} />;
      case 'utilization': return <ResourceUtilization />;
      case 'bench':       return <BenchManagement />;
      case 'leave':       return <LeaveManagement />;
      case 'risks':       return <DeliveryRisk />;
      case 'notif':       return <NotificationsPage />;
      case 'reports':     return <ReportsPage />;
      case 'ai':          return <AICopilot />;
      default:            return <ExecDashboard />;
    }
  };

  return (
    <div className="app">
      <Sidebar user={user} page={page} onNavigate={setPage} />
      <div className="main">
        <Topbar page={page} onNotif={() => setPage('notif')} onLogout={handleLogout} />
        <div className="content">
          {renderPage()}
        </div>
      </div>
    </div>
  );
}
