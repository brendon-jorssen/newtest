import React, { useState } from 'react';

const COLUMNS = [
  { key: 'entryId', label: 'ID', group: 'left' },
  { key: 'refId', label: 'Ref ID', group: 'left' },
  { key: 'subject', label: 'Subject', group: 'left' },
  { key: 'status', label: 'Status', group: 'right' },
  { key: 'operator', label: 'Operator', group: 'right' },
  { key: 'charged', label: 'Charged', group: 'right' },
  { key: 'clocked', label: 'Clocked', group: 'right' },
  { key: 'estimate', label: 'Estimate', group: 'right' },
  { key: 'variance', label: 'Var', group: 'right' },
  { key: 'purchaseOrder', label: 'PO', group: 'right' },
];

function formatDate(dateStr) {
  const date = new Date(dateStr);
  const day = date.getDate();
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];
  return `${day}-${months[date.getMonth()]}-${date.getFullYear()}`;
}

function formatDecimal(val) {
  if (val === 0 || val === null || val === undefined) return '';
  return val.toFixed(2);
}

export default function DataGrid({ data }) {
  const [collapsedUsers, setCollapsedUsers] = useState({});
  const [collapsedDates, setCollapsedDates] = useState({});

  const toggleUser = (fullName) => {
    setCollapsedUsers((prev) => ({ ...prev, [fullName]: !prev[fullName] }));
  };

  const toggleDate = (key) => {
    setCollapsedDates((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const leftColCount = COLUMNS.filter((c) => c.group === 'left').length;
  const rightColCount = COLUMNS.filter((c) => c.group === 'right').length;

  return (
    <div className="grid-container">
      <table className="data-grid">
        <thead>
          <tr>
            {COLUMNS.map((col, i) => (
              <th
                key={col.key}
                className={col.key === 'status' ? 'divider' : ''}
              >
                {col.label}
                <span className="col-menu">&#8942;</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((userGroup) => {
            const userCollapsed = collapsedUsers[userGroup.fullName];
            const rows = [];

            // User group header
            rows.push(
              <tr key={`user-${userGroup.fullName}`} className="group-header-user">
                <td colSpan={leftColCount}>
                  <span
                    className="expand-icon"
                    onClick={() => toggleUser(userGroup.fullName)}
                  >
                    {userCollapsed ? '\u25B6' : '\u25BC'}
                  </span>
                  Full Name: {userGroup.fullName} - {userGroup.email}
                </td>
                <td className="divider" colSpan={2}></td>
                <td></td>
                <td className="subtotal-value">
                  [ {userGroup.totalClocked.toFixed(2)} ]
                </td>
                <td colSpan={rightColCount - 4}></td>
              </tr>
            );

            if (!userCollapsed) {
              userGroup.dateGroups.forEach((dateGroup) => {
                const dateKey = `${userGroup.fullName}-${dateGroup.date}`;
                const dateCollapsed = collapsedDates[dateKey];

                // Date group header
                rows.push(
                  <tr key={`date-${dateKey}`} className="group-header-date">
                    <td colSpan={leftColCount}>
                      <span
                        className="expand-icon"
                        onClick={() => toggleDate(dateKey)}
                      >
                        {dateCollapsed ? '\u25B6' : '\u25BC'}
                      </span>
                      Date: {formatDate(dateGroup.date)}
                    </td>
                    <td className="divider" colSpan={2}></td>
                    <td></td>
                    <td className="subtotal-value">
                      [ {dateGroup.totalClocked.toFixed(2)} ]
                    </td>
                    <td colSpan={rightColCount - 4}></td>
                  </tr>
                );

                if (!dateCollapsed) {
                  dateGroup.entries.forEach((entry) => {
                    rows.push(
                      <tr key={`entry-${entry.id}`} className="data-row">
                        <td>
                          <a className="entry-link" href="#">
                            {entry.entryId}
                          </a>
                        </td>
                        <td>{entry.refId}</td>
                        <td>{entry.subject}</td>
                        <td className="divider">{entry.status}</td>
                        <td>{entry.operator}</td>
                        <td>{formatDecimal(entry.charged)}</td>
                        <td className="clocked-value">
                          {formatDecimal(entry.clocked)}
                        </td>
                        <td>{formatDecimal(entry.estimate)}</td>
                        <td
                          className={
                            entry.variance < 0
                              ? 'variance-negative'
                              : entry.variance > 0
                              ? 'variance-positive'
                              : ''
                          }
                        >
                          {formatDecimal(entry.variance)}
                        </td>
                        <td>{entry.purchaseOrder}</td>
                      </tr>
                    );
                  });
                }
              });
            }

            return rows;
          })}
        </tbody>
      </table>
    </div>
  );
}
