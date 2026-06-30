import React from 'react';
import '../styles/Topbar.css';
import { NOTIFICATIONS, PAGE_TITLES } from '../data/index.js';

export default function Topbar({ page, onNotif, onLogout }) {
  const unread = NOTIFICATIONS.filter(n => n.unread).length;

  return (
    <div className="topbar">
      <div className="topbar-title">{PAGE_TITLES[page] || 'Dashboard'}</div>

      <div className="topbar-search">
        <span className="search-icon">🔍</span>
        <input placeholder="Search projects, employees..." />
      </div>

      <div className="topbar-actions">
        <div className="icon-btn" onClick={onNotif}>
          🔔
          <span className="badge">{unread}</span>
        </div>
        <div className="icon-btn">⚙️</div>
        <button className="logout-btn" onClick={onLogout}>← Sign Out</button>
      </div>
    </div>
  );
}
