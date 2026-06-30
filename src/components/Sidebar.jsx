import React from 'react';
import '../styles/Sidebar.css';
import { NAV } from '../data/index.js';

export default function Sidebar({ user, page, onNavigate }) {
  const nav = NAV[user.id] || NAV.emp;

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">⚡</div>
        <div className="sidebar-logo-text">CogniFlow</div>
      </div>

      <div className="sidebar-nav">
        {nav.map(group => (
          <div key={group.group}>
            <div className="nav-group-label">{group.group}</div>
            {group.items.map(item => (
              <div
                key={item.key}
                className={`nav-item ${page === item.key ? 'active' : ''}`}
                onClick={() => onNavigate(item.key)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
                {item.badge && <span className="nav-badge">{item.badge}</span>}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="sidebar-user">
        <div className="user-avatar" style={{ background: user.color }}>
          {user.initials}
        </div>
        <div className="user-info">
          <div className="user-name">{user.name}</div>
          <div className="user-role">{user.role}</div>
        </div>
      </div>
    </div>
  );
}
