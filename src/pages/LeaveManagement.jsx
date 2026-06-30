import React from 'react';
import { PROJECTS } from '../data/index.js';

export default function LeaveManagement() {
  const calDays = Array.from({ length: 31 }, (_, i) => i + 1);
  const leaves   = [5, 6, 14, 15, 22];
  const holidays = [4, 25];

  const pending = [
    { name: 'Kavya Reddy',  type: 'Annual Leave', dates: 'Jul 7–11', days: 5 },
    { name: 'Aditya Kumar', type: 'Sick Leave',   dates: 'Jun 30',   days: 1 },
  ];

  return (
    <div className="fade-in">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h2>Leave Management</h2>
            <p>Leave calendar, approvals, and capacity planning</p>
          </div>
          <button className="btn btn-primary">+ Apply Leave</button>
        </div>
      </div>

      <div className="grid-21">
        <div className="card">
          <div className="card-header"><div className="card-title">June 2026 — Team Calendar</div></div>
          <div className="leave-cal" style={{ marginBottom: 12 }}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
              <div key={d} className="cal-day header">{d}</div>
            ))}
            {calDays.map(d => (
              <div key={d} className={`cal-day ${
                d === 29     ? 'today'
                : leaves.includes(d)   ? 'leave'
                : holidays.includes(d) ? 'holiday'
                : [0, 6].includes((d) % 7) ? 'weekend'
                : ''
              }`}>
                {d}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 16, fontSize: 11 }}>
            {[
              { c: 'var(--accent)', l: 'Today'   },
              { c: 'var(--red)',    l: 'Leave'   },
              { c: 'var(--yellow)', l: 'Holiday' },
              { c: 'var(--text3)', l: 'Weekend'  },
            ].map(l => (
              <div key={l.l} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <div style={{ width: 10, height: 10, borderRadius: 2, background: l.c }} />
                {l.l}
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="card">
            <div className="card-title" style={{ marginBottom: 14 }}>Pending Leave Requests</div>
            {pending.map((l, i) => (
              <div key={i} className="approval-card" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 10 }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', width: '100%' }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: '50%',
                    background: 'var(--accent-g)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 700, fontSize: 12, color: '#fff',
                  }}>
                    {l.name.split(' ').map(w => w[0]).join('')}
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{l.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text2)' }}>
                      {l.type} · {l.dates} ({l.days} day{l.days > 1 ? 's' : ''})
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8, width: '100%' }}>
                  <button className="btn btn-sm btn-success" style={{ flex: 1 }}>Approve</button>
                  <button className="btn btn-sm btn-danger"  style={{ flex: 1 }}>Reject</button>
                </div>
              </div>
            ))}
          </div>

          <div className="card">
            <div className="card-title" style={{ marginBottom: 14 }}>Impact on Capacity</div>
            <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 12 }}>
              Approved leaves this week reduce project capacity by:
            </div>
            {PROJECTS.filter(p => p.status === 'Active').slice(0, 3).map(p => (
              <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <span style={{ fontFamily: 'monospace', fontSize: 10, width: 60, color: 'var(--accent)' }}>{p.id}</span>
                <div className="progress-bar" style={{ flex: 1 }}>
                  <div className="progress-fill fill-red" style={{ width: '8%' }} />
                </div>
                <span style={{ fontSize: 11, color: 'var(--red)' }}>-8%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
