import React from 'react';

const STATUS_COLORS = {
  Healthy: '#4ade80',
  Degraded: '#f59e0b',
  Down: '#f87171',
};

const Dashboard = ({ resources }) => {
  const total = resources.length;
  const healthy = resources.filter((r) => r.status === 'Healthy').length;
  const degraded = resources.filter((r) => r.status === 'Degraded').length;
  const down = resources.filter((r) => r.status === 'Down').length;

  const cards = [
    { label: 'Total Resources', value: total, color: '#6366f1' },
    { label: 'Healthy', value: healthy, color: '#4ade80' },
    { label: 'Degraded', value: degraded, color: '#f59e0b' },
    { label: 'Down', value: down, color: '#f87171' },
  ];

  return (
    <section className="dashboard">
      <h2>Resource Summary</h2>
      <div className="summary-grid">
        {cards.map((card) => (
          <div key={card.label} className="summary-card" style={{ borderColor: card.color }}>
            <div className="card-label">{card.label}</div>
            <div className="card-value" style={{ color: card.color }}>
              {card.value}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Dashboard;