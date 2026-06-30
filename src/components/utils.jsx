import React from 'react';

// ─── FORMATTERS ────────────────────────────────────────────────
export const fmt = (n) =>
  n >= 10000000 ? `₹${(n / 10000000).toFixed(1)} Cr`
  : n >= 100000 ? `₹${(n / 100000).toFixed(1)} L`
  : `₹${n.toLocaleString()}`;

export const pct = (a, b) => Math.round((a / b) * 100);

// ─── BADGE HELPERS ─────────────────────────────────────────────
export const healthBadge = (h) =>
  h === 'green'  ? <span className="badge badge-green">🟢 On Track</span>
  : h === 'yellow' ? <span className="badge badge-yellow">🟡 At Risk</span>
  : <span className="badge badge-red">🔴 Critical</span>;

export const statusBadge = (s) => {
  const map = {
    Active: 'badge-green', Planning: 'badge-blue', Completed: 'badge-gray',
    'On Hold': 'badge-yellow', Cancelled: 'badge-red',
    Approved: 'badge-green', Pending: 'badge-yellow',
    Rejected: 'badge-red', Submitted: 'badge-blue', 'Finance Lock': 'badge-purple',
  };
  return <span className={`badge ${map[s] || 'badge-gray'}`}>{s}</span>;
};

export const riskBadge = (l) =>
  l === 'High'   ? <span className="risk-level" style={{ background: 'rgba(239,68,68,.15)', color: 'var(--red)' }}>HIGH</span>
  : l === 'Medium' ? <span className="risk-level" style={{ background: 'rgba(245,158,11,.15)', color: 'var(--yellow)' }}>MED</span>
  : <span className="risk-level" style={{ background: 'rgba(16,185,129,.15)', color: 'var(--green)' }}>LOW</span>;

// ─── DONUT CHART ───────────────────────────────────────────────
export function DonutChart({ segments, size = 120, stroke = 14 }) {
  const r = size / 2 - stroke;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--surface3)" strokeWidth={stroke} />
      {segments.map((s, i) => {
        const len = (s.pct / 100) * circ;
        const el = (
          <circle key={i} cx={size / 2} cy={size / 2} r={r} fill="none"
            stroke={s.color} strokeWidth={stroke}
            strokeDasharray={`${len} ${circ - len}`}
            strokeDashoffset={-offset} strokeLinecap="round" />
        );
        offset += len;
        return el;
      })}
    </svg>
  );
}

// ─── PROGRESS RING ─────────────────────────────────────────────
export function ProgressRing({ pct: p, size = 56, stroke = 5, color = 'var(--accent)' }) {
  const r = (size - stroke * 2) / 2;
  const circ = 2 * Math.PI * r;
  return (
    <div className="util-ring" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--surface3)" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke}
          strokeDasharray={`${(p / 100) * circ} ${circ}`} strokeLinecap="round" />
      </svg>
      <span className="ring-val" style={{ fontSize: size < 50 ? 10 : 12, color }}>{p}%</span>
    </div>
  );
}
