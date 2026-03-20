import React, { useState } from 'react';

export default function GridFooter({
  page,
  totalPages,
  totalCount,
  pageSize,
  grandTotal,
  onPageChange,
  onPageSizeChange,
  onExport,
  onSRSummary,
}) {
  const [goToPage, setGoToPage] = useState(page);

  const handleGoTo = (e) => {
    if (e.key === 'Enter') {
      const p = parseInt(goToPage);
      if (p >= 1 && p <= totalPages) {
        onPageChange(p);
      }
    }
  };

  const startRecord = totalCount === 0 ? 0 : (page - 1) * pageSize + 1;
  const endRecord = Math.min(page * pageSize, totalCount);

  return (
    <>
      <div className="total-row">Total: {grandTotal.toFixed(2)}</div>
      <div className="grid-footer">
        <div className="pagination">
          <button disabled={page <= 1} onClick={() => onPageChange(1)}>
            &#x23EE;
          </button>
          <button disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
            &#x25C0;
          </button>
          <button className="active-page">{page}</button>
          <button
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
          >
            &#x25B6;
          </button>
          <button
            disabled={page >= totalPages}
            onClick={() => onPageChange(totalPages)}
          >
            &#x23ED;
          </button>

          <div className="goto-input">
            <span>Go to</span>
            <input
              type="text"
              value={goToPage}
              onChange={(e) => setGoToPage(e.target.value)}
              onKeyDown={handleGoTo}
            />
            <span>of {totalPages}</span>
          </div>

          <div className="page-size-select">
            <select
              value={pageSize}
              onChange={(e) => onPageSizeChange(parseInt(e.target.value))}
            >
              <option value={10}>10...</option>
              <option value={25}>25...</option>
              <option value={50}>50...</option>
              <option value={100}>100...</option>
            </select>
            <span>records per page</span>
          </div>
        </div>

        <div className="footer-actions">
          <button onClick={onExport}>
            <span className="icon">&#128196;</span> Export Time Cards
          </button>
          <button onClick={onSRSummary}>
            <span className="icon">&#128196;</span> SR Summary
          </button>
        </div>

        <div className="record-count">
          Showing {startRecord}-{endRecord} of {totalCount} records
        </div>
      </div>
    </>
  );
}
