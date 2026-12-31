import React from 'react';

const ENVIRONMENTS = ['Production', 'Staging', 'Development', 'QA'];
const STATUSES = ['Healthy', 'Degraded', 'Down'];

const SearchFilters = ({ search, environment, status, onChange }) => {
  return (
    <section className="filters">
      <div className="filters-inner">
        <div className="search-box">
          <label htmlFor="search">Search by name or region</label>
          <input
            id="search"
            type="text"
            placeholder="Search resources..."
            value={search}
            onChange={(e) => onChange('search', e.target.value)}
          />
        </div>

        <div className="filter-box">
          <label htmlFor="environment">Environment</label>
          <select
            id="environment"
            value={environment}
            onChange={(e) => onChange('environment', e.target.value)}
          >
            <option value="all">All environments</option>
            {ENVIRONMENTS.map((env) => (
              <option key={env} value={env}>
                {env}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-box">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            value={status}
            onChange={(e) => onChange('status', e.target.value)}
          >
            <option value="all">All statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <button className="btn-clear" onClick={() => onChange('reset', '')}>
          Clear filters
        </button>
      </div>
    </section>
  );
};

export default SearchFilters;