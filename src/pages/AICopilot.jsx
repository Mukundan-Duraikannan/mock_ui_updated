import React, { useState, useRef, useEffect } from 'react';
import { AI_SUGGESTIONS, AI_RESPONSES } from '../data/index.js';

export default function AICopilot() {
  const [messages, setMessages] = useState([
    { role: 'bot', text: "👋 Hello! I'm your AI Project Copilot. I can help you analyze risks, find resources, forecast delivery, and summarize project status. What would you like to know?" },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = (q) => {
    const question = q || input;
    if (!question.trim()) return;

    setMessages(m => [...m, { role: 'user', text: question }]);
    setInput('');
    setLoading(true);

    setTimeout(() => {
      const key = Object.keys(AI_RESPONSES).find(k =>
        k !== 'default' && question.toLowerCase().includes(k.split(' ')[0])
      );
      const ans = AI_RESPONSES[key] || AI_RESPONSES['default'];
      setMessages(m => [...m, { role: 'bot', text: ans }]);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="fade-in" style={{ height: 'calc(100vh - 110px)', display: 'flex', flexDirection: 'column' }}>
      <div className="page-header" style={{ marginBottom: 12 }}>
        <h2>AI Copilot <span style={{ fontSize: 12, fontWeight: 400, color: 'var(--text2)', marginLeft: 8 }}>Powered by Azure OpenAI</span></h2>
        <p>Ask anything about your projects, resources, risks, and forecasts</p>
      </div>

      <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', background: 'rgba(99,102,241,.05)' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--purple)', textTransform: 'uppercase', letterSpacing: 1 }}>
            🤖 AI Suggestions — Click to ask
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
            {AI_SUGGESTIONS.map(s => (
              <button key={s} className="ai-chip" onClick={() => send(s)}>{s}</button>
            ))}
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {messages.map((m, i) => (
            <div key={i} className={`ai-msg ${m.role}`}>
              <div className="ai-msg-role">{m.role === 'bot' ? '🤖 CogniAI' : '👤 You'}</div>
              <div className="ai-msg-text" style={{ whiteSpace: 'pre-line' }}>{m.text}</div>
            </div>
          ))}
          {loading && (
            <div className="ai-msg bot">
              <div className="ai-msg-role">🤖 CogniAI</div>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <div className="spinner" />
                <span style={{ fontSize: 12, color: 'var(--text2)' }}>Analyzing your data...</span>
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        <div style={{ display: 'flex', gap: 10, padding: 16, borderTop: '1px solid var(--border)', background: 'var(--surface)' }}>
          <input
            className="ai-input"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
            placeholder="Ask anything — project risks, resource suggestions, budget forecast..."
          />
          <button className="btn btn-primary" onClick={() => send()} style={{ flexShrink: 0 }}>Send ↑</button>
        </div>
      </div>
    </div>
  );
}
