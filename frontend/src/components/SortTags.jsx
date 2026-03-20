import React from 'react';

export default function SortTags({ sorts, onRemoveSort }) {
  if (sorts.length === 0) return null;

  return (
    <div className="sort-tags">
      {sorts.map((sort) => (
        <div key={sort.field} className="sort-tag">
          <span className="arrow">{sort.direction === 'asc' ? '\u2191' : '\u2193'}</span>
          <span>{sort.label}</span>
          <span className="remove" onClick={() => onRemoveSort(sort.field)}>
            &times;
          </span>
        </div>
      ))}
    </div>
  );
}
