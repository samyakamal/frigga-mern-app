import React from 'react';

const STATUS_COLORS = {
  Healthy: '#4ade80',
  Degraded: '#f59e0b',
  Down: '#f87171',
};

const formatDate = (dateString) => {
  if (!dateString) return '—';
  const date = new Date(dateString);
  return date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const StatusBadge = ({ status }) => (
  <span
    className="status-badge"
    style={{
      backgroundColor: `${STATUS_COLORS[status]}22`,
      color: STATUS_COLORS[status],
      borderColor: STATUS_COLORS[status],
    }}
  >
    {status}
  </span>
);

const ResourceTable = ({ resources, loading, error, onEdit, onDelete }) => {
  if (loading) {
    return (
      <section className="resource-table">
        <div className="loading">Loading resources…</div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="resource-table">
        <div className="error-banner">{error}</div>
      </section>
    );
  }

  if (!resources || resources.length === 0) {
    return (
      <section className="resource-table">
        <div className="empty-state">
          <svg className="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
          <p>No resources found.</p>
          <span>Add your first resource to get started.</span>
        </div>
      </section>
    );
  }

  return (
    <section className="resource-table">
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>URL</th>
              <th>Environment</th>
              <th>Region</th>
              <th>Owner</th>
              <th>Status</th>
              <th>Last Checked</th>
              <th style={{ width: '120px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {resources.map((resource) => (
              <tr key={resource._id}>
                <td className="resource-name">{resource.name}</td>
                <td>
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resource-url"
                  >
                    {resource.url}
                  </a>
                </td>
                <td><span className="env-badge">{resource.environment}</span></td>
                <td>{resource.region}</td>
                <td>{resource.owner}</td>
                <td><StatusBadge status={resource.status} /></td>
                <td>{formatDate(resource.lastChecked)}</td>
                <td className="actions">
                  <button className="btn-icon btn-edit" onClick={() => onEdit(resource)} title="Edit">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                  </button>
                  <button className="btn-icon btn-delete" onClick={() => onDelete(resource._id)} title="Delete">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default ResourceTable;