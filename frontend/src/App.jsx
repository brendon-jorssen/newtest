import React, { useState, useEffect, useCallback } from 'react';
import FilterBar from './components/FilterBar';
import SortTags from './components/SortTags';
import DataGrid from './components/DataGrid';
import GridFooter from './components/GridFooter';
import {
  getTimeEntries,
  getClients,
  getWeeks,
  exportTimeCards,
  getSRSummary,
} from './services/api';

const DEFAULT_FILTER = {
  viewBy: 'UserByDay',
  year: 2025,
  week: 1,
  client: 'ALL',
  activeSRsOnly: false,
  filterUser: '',
  page: 1,
  pageSize: 10,
};

export default function App() {
  const [filter, setFilter] = useState(DEFAULT_FILTER);
  const [data, setData] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [grandTotal, setGrandTotal] = useState(0);
  const [clients, setClients] = useState([]);
  const [weeks, setWeeks] = useState([]);
  const [sorts, setSorts] = useState([
    { field: 'fullName', label: 'Full Name', direction: 'asc' },
    { field: 'date', label: 'Date', direction: 'asc' },
  ]);

  const fetchData = useCallback(async () => {
    try {
      const result = await getTimeEntries(filter);
      setData(result.items);
      setTotalCount(result.totalCount);
      setTotalPages(result.totalPages);
      setGrandTotal(result.grandTotal);
    } catch (err) {
      console.error('Failed to fetch time entries:', err);
    }
  }, [filter]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    getClients()
      .then(setClients)
      .catch((err) => console.error('Failed to fetch clients:', err));
  }, []);

  useEffect(() => {
    getWeeks(filter.year)
      .then(setWeeks)
      .catch((err) => console.error('Failed to fetch weeks:', err));
  }, [filter.year]);

  const handleFilterChange = (updates) => {
    setFilter((prev) => ({ ...prev, ...updates, page: updates.page || 1 }));
  };

  const handleRemoveSort = (field) => {
    setSorts((prev) => prev.filter((s) => s.field !== field));
  };

  const handlePageChange = (page) => {
    setFilter((prev) => ({ ...prev, page }));
  };

  const handlePageSizeChange = (pageSize) => {
    setFilter((prev) => ({ ...prev, pageSize, page: 1 }));
  };

  const handleExport = () => {
    exportTimeCards(filter).catch((err) =>
      console.error('Export failed:', err)
    );
  };

  const handleSRSummary = async () => {
    try {
      const summary = await getSRSummary(filter);
      alert(
        'SR Summary:\n\n' +
          summary
            .map(
              (s) =>
                `${s.entryId} - ${s.subject}: Clocked ${s.totalClocked}h, Charged ${s.totalCharged}h`
            )
            .join('\n')
      );
    } catch (err) {
      console.error('Failed to get SR summary:', err);
    }
  };

  return (
    <div className="app-container">
      <FilterBar
        filter={filter}
        onFilterChange={handleFilterChange}
        clients={clients}
        users={[]}
        weeks={weeks}
      />
      <SortTags sorts={sorts} onRemoveSort={handleRemoveSort} />
      <DataGrid data={data} />
      <GridFooter
        page={filter.page}
        totalPages={totalPages}
        totalCount={totalCount}
        pageSize={filter.pageSize}
        grandTotal={grandTotal}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
        onExport={handleExport}
        onSRSummary={handleSRSummary}
      />
    </div>
  );
}
