import React from 'react';

const VIEW_OPTIONS = [
  { value: 'UserByDay', label: 'User by Day' },
  { value: 'UserByWeek', label: 'User by Week' },
  { value: 'ClientByDay', label: 'Client by Day' },
];

export default function FilterBar({
  filter,
  onFilterChange,
  clients,
  users,
  weeks,
}) {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear - 2 + i);

  return (
    <div className="time-tracker-header">
      <div className="logo">
        <div className="clock-icon">&#128339;</div>
        <span>Time Tracker</span>
      </div>

      <div className="filter-bar">
        <div className="filter-group">
          <label>View by</label>
          <select
            value={filter.viewBy}
            onChange={(e) => onFilterChange({ viewBy: e.target.value })}
          >
            {VIEW_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Year</label>
          <select
            value={filter.year}
            onChange={(e) =>
              onFilterChange({ year: parseInt(e.target.value), week: 1 })
            }
          >
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group week">
          <label>Week</label>
          <select
            value={filter.week}
            onChange={(e) =>
              onFilterChange({ week: parseInt(e.target.value) })
            }
          >
            {weeks.map((w) => (
              <option key={w.weekNumber} value={w.weekNumber}>
                {w.label}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group client">
          <label>Client</label>
          <select
            value={filter.client || 'ALL'}
            onChange={(e) => onFilterChange({ client: e.target.value })}
          >
            <option value="ALL">- ALL -</option>
            {clients.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="checkbox-group">
          <input
            type="checkbox"
            id="activeSRs"
            checked={filter.activeSRsOnly}
            onChange={(e) =>
              onFilterChange({ activeSRsOnly: e.target.checked })
            }
          />
          <label htmlFor="activeSRs">Active SRs Only</label>
        </div>

        <div className="user-filter">
          <label>Filter Clocked Hours for</label>
          <div className="user-filter-input">
            <input
              type="text"
              value={filter.filterUser || ''}
              onChange={(e) => onFilterChange({ filterUser: e.target.value })}
              placeholder="Type to filter..."
            />
            {filter.filterUser && (
              <button
                className="clear-btn"
                onClick={() => onFilterChange({ filterUser: '' })}
                title="Clear filter"
              >
                &#10005;
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
