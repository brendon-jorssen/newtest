import axios from 'axios';

const api = axios.create({
  baseURL: '/api'
});

export async function getTimeEntries(filter) {
  const params = new URLSearchParams();
  if (filter.viewBy) params.append('ViewBy', filter.viewBy);
  if (filter.year) params.append('Year', filter.year);
  if (filter.week) params.append('Week', filter.week);
  if (filter.client && filter.client !== 'ALL') params.append('Client', filter.client);
  if (filter.activeSRsOnly) params.append('ActiveSRsOnly', 'true');
  if (filter.filterUser) params.append('FilterUser', filter.filterUser);
  if (filter.page) params.append('Page', filter.page);
  if (filter.pageSize) params.append('PageSize', filter.pageSize);

  const response = await api.get(`/timeentries?${params.toString()}`);
  return response.data;
}

export async function getClients() {
  const response = await api.get('/timeentries/clients');
  return response.data;
}

export async function getUsers() {
  const response = await api.get('/timeentries/users');
  return response.data;
}

export async function getWeeks(year) {
  const response = await api.get(`/timeentries/weeks/${year}`);
  return response.data;
}

export async function exportTimeCards(filter) {
  const params = new URLSearchParams();
  if (filter.year) params.append('Year', filter.year);
  if (filter.week) params.append('Week', filter.week);
  if (filter.client && filter.client !== 'ALL') params.append('Client', filter.client);
  if (filter.activeSRsOnly) params.append('ActiveSRsOnly', 'true');
  if (filter.filterUser) params.append('FilterUser', filter.filterUser);

  const response = await api.get(`/timeentries/export?${params.toString()}`, {
    responseType: 'blob'
  });

  const url = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'time-cards.csv');
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export async function getSRSummary(filter) {
  const params = new URLSearchParams();
  if (filter.year) params.append('Year', filter.year);
  if (filter.week) params.append('Week', filter.week);
  if (filter.client && filter.client !== 'ALL') params.append('Client', filter.client);

  const response = await api.get(`/timeentries/summary?${params.toString()}`);
  return response.data;
}
