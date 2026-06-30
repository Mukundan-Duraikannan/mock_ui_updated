import React, { useState } from 'react';
import '../styles/Login.css';
import { USERS } from '../data/index.js';

const ROLE_ICONS = { ceo: '👔', pm: '📋', emp: '💻' };

export default function Login({ onLogin }) {
  const [roleSelect, setRoleSelect] = useState('ceo');

  return (
    <div className="login-page">
      <div className="login-bg" />
      <div className="login-grid" />

      <div className="login-card">
        <div className="login-logo">
          <div className="login-logo-mark">⚡</div>
          <h1>CogniFlow</h1>
          <p>Enterprise Project Governance Platform</p>
        </div>

        <div className="login-section-title">Select Role to Demo</div>

        <div className="role-grid">
          {Object.entries(USERS).map(([k, u]) => (
            <div
              key={k}
              className={`role-btn ${roleSelect === k ? 'active' : ''}`}
              onClick={() => setRoleSelect(k)}
            >
              <div className="role-icon">{ROLE_ICONS[k]}</div>
              <div className="role-name">{k.toUpperCase()}</div>
              <div className="role-sub">{u.name.split(' ')[0]}</div>
            </div>
          ))}
        </div>

        <div className="login-field">
          <label>Email</label>
          <input type="email" value={USERS[roleSelect].email} readOnly style={{ color: 'var(--text2)' }} />
        </div>

        <div className="login-field">
          <label>Password</label>
          <input type="password" value={USERS[roleSelect].pass} readOnly style={{ color: 'var(--text2)' }} />
        </div>

        <button className="login-btn" onClick={() => onLogin(roleSelect)}>
          Sign In as {USERS[roleSelect].role} →
        </button>

        <div className="login-creds">
          <strong>Demo Credentials</strong>
          {Object.values(USERS).map(u => (
            <div key={u.id}>{u.email} / {u.pass}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
