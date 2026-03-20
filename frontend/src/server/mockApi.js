import express from 'express';

const app = express();
app.use(express.json());

const timeEntries = [
  {
    id: 1,
    entryId: 'V1-02507',
    refId: '25-02507',
    subject: 'V1A - Business Support 2025',
    status: 'Complete',
    operator: 'V1A',
    charged: 0,
    clocked: 4.50,
    estimate: 0,
    variance: -4.50,
    purchaseOrder: '',
    fullName: 'Jorssen, Peter',
    email: 'pjorssen@prodigalsonventures.com',
    date: '2025-03-18',
    client: 'V1A',
    isActiveSR: true,
  },
  {
    id: 2,
    entryId: 'V1-02508',
    refId: '25-02508',
    subject: 'V1A - Infrastructure Maintenance',
    status: 'In Progress',
    operator: 'V1A',
    charged: 0,
    clocked: 2.25,
    estimate: 4.00,
    variance: 1.75,
    purchaseOrder: 'PO-1234',
    fullName: 'Jorssen, Peter',
    email: 'pjorssen@prodigalsonventures.com',
    date: '2025-03-19',
    client: 'V1A',
    isActiveSR: true,
  },
  {
    id: 3,
    entryId: 'AC-01022',
    refId: '25-01022',
    subject: 'ACME - Network Setup',
    status: 'Complete',
    operator: 'ACME',
    charged: 3.00,
    clocked: 3.00,
    estimate: 3.00,
    variance: 0,
    purchaseOrder: '',
    fullName: 'Smith, John',
    email: 'jsmith@prodigalsonventures.com',
    date: '2025-03-18',
    client: 'ACME',
    isActiveSR: true,
  },
  {
    id: 4,
    entryId: 'AC-01023',
    refId: '25-01023',
    subject: 'ACME - Server Migration',
    status: 'In Progress',
    operator: 'ACME',
    charged: 0,
    clocked: 6.00,
    estimate: 8.00,
    variance: 2.00,
    purchaseOrder: 'PO-5678',
    fullName: 'Smith, John',
    email: 'jsmith@prodigalsonventures.com',
    date: '2025-03-18',
    client: 'ACME',
    isActiveSR: true,
  },
];

function getWeekDates(year, weekNumber) {
  const jan1 = new Date(year, 0, 1);
  let dayOfWeek = jan1.getDay();
  if (dayOfWeek === 0) dayOfWeek = 7; // Sunday = 7
  let startOfFirstWeek = new Date(jan1);
  startOfFirstWeek.setDate(jan1.getDate() - dayOfWeek + 1);
  if (startOfFirstWeek > jan1) {
    startOfFirstWeek.setDate(startOfFirstWeek.getDate() - 7);
  }
  const weekStart = new Date(startOfFirstWeek);
  weekStart.setDate(startOfFirstWeek.getDate() + (weekNumber - 1) * 7);
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);
  return { weekStart, weekEnd };
}

app.get('/api/timeentries', (req, res) => {
  const year = parseInt(req.query.Year) || 2025;
  const week = parseInt(req.query.Week) || 1;
  const client = req.query.Client;
  const activeSRsOnly = req.query.ActiveSRsOnly === 'true';
  const filterUser = req.query.FilterUser || '';
  const page = parseInt(req.query.Page) || 1;
  const pageSize = parseInt(req.query.PageSize) || 10;

  const { weekStart, weekEnd } = getWeekDates(year, week);

  let filtered = timeEntries.filter((e) => {
    const entryDate = new Date(e.date);
    return entryDate.getFullYear() === year;
  });

  filtered = filtered.filter((e) => {
    const entryDate = new Date(e.date);
    return entryDate >= weekStart && entryDate <= weekEnd;
  });

  if (client && client !== 'ALL') {
    filtered = filtered.filter((e) => e.client === client);
  }

  if (activeSRsOnly) {
    filtered = filtered.filter((e) => e.isActiveSR);
  }

  if (filterUser) {
    filtered = filtered.filter((e) =>
      e.fullName.toLowerCase().includes(filterUser.toLowerCase())
    );
  }

  const grandTotal = filtered.reduce((sum, e) => sum + e.clocked, 0);

  // Group by user then date
  const userMap = {};
  filtered.forEach((e) => {
    if (!userMap[e.fullName]) {
      userMap[e.fullName] = { fullName: e.fullName, email: e.email, entries: [] };
    }
    userMap[e.fullName].entries.push(e);
  });

  const grouped = Object.values(userMap)
    .sort((a, b) => a.fullName.localeCompare(b.fullName))
    .map((ug) => {
      const dateMap = {};
      ug.entries.forEach((e) => {
        const dateKey = e.date;
        if (!dateMap[dateKey]) {
          dateMap[dateKey] = { date: dateKey, entries: [] };
        }
        dateMap[dateKey].entries.push(e);
      });

      const dateGroups = Object.values(dateMap)
        .sort((a, b) => a.date.localeCompare(b.date))
        .map((dg) => ({
          date: dg.date,
          totalClocked: dg.entries.reduce((s, e) => s + e.clocked, 0),
          entries: dg.entries.sort((a, b) => a.entryId.localeCompare(b.entryId)),
        }));

      return {
        fullName: ug.fullName,
        email: ug.email,
        totalClocked: ug.entries.reduce((s, e) => s + e.clocked, 0),
        dateGroups,
      };
    });

  const totalCount = grouped.length;
  const paged = grouped.slice((page - 1) * pageSize, page * pageSize);

  res.json({
    items: paged,
    totalCount,
    page,
    pageSize,
    totalPages: Math.ceil(totalCount / pageSize) || 1,
    grandTotal,
  });
});

app.get('/api/timeentries/clients', (req, res) => {
  const clients = [...new Set(timeEntries.map((e) => e.client))].sort();
  res.json(clients);
});

app.get('/api/timeentries/users', (req, res) => {
  const seen = new Set();
  const users = [];
  timeEntries.forEach((e) => {
    if (!seen.has(e.fullName)) {
      seen.add(e.fullName);
      users.push({ fullName: e.fullName, email: e.email });
    }
  });
  res.json(users.sort((a, b) => a.fullName.localeCompare(b.fullName)));
});

app.get('/api/timeentries/weeks/:year', (req, res) => {
  const year = parseInt(req.params.year);
  const weeks = [];
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  for (let i = 1; i <= 53; i++) {
    const { weekStart, weekEnd } = getWeekDates(year, i);
    const fmt = (d) => `${String(d.getDate()).padStart(2,'0')}-${months[d.getMonth()]}-${d.getFullYear()}`;
    weeks.push({
      weekNumber: i,
      label: `[ ${i} ] ${fmt(weekStart)} to ${fmt(weekEnd)}`,
      startDate: weekStart.toISOString(),
      endDate: weekEnd.toISOString(),
    });
    if (weekEnd.getFullYear() > year && weekEnd.getMonth() > 0) break;
  }
  res.json(weeks);
});

app.get('/api/timeentries/export', (req, res) => {
  let csv = 'ID,Ref ID,Subject,Status,Operator,Charged,Clocked,Estimate,Var,PO,Full Name,Date,Client\n';
  timeEntries.forEach((e) => {
    csv += `${e.entryId},${e.refId},"${e.subject}",${e.status},${e.operator},${e.charged},${e.clocked},${e.estimate},${e.variance},${e.purchaseOrder},"${e.fullName}",${e.date},${e.client}\n`;
  });
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="time-cards.csv"');
  res.send(csv);
});

app.get('/api/timeentries/summary', (req, res) => {
  const summaryMap = {};
  timeEntries.forEach((e) => {
    if (!summaryMap[e.entryId]) {
      summaryMap[e.entryId] = { entryId: e.entryId, subject: e.subject, status: e.status, totalClocked: 0, totalCharged: 0, totalEstimate: 0 };
    }
    summaryMap[e.entryId].totalClocked += e.clocked;
    summaryMap[e.entryId].totalCharged += e.charged;
    summaryMap[e.entryId].totalEstimate += e.estimate;
  });
  res.json(Object.values(summaryMap).sort((a, b) => a.entryId.localeCompare(b.entryId)));
});

const PORT = 5062;
app.listen(PORT, () => {
  console.log(`Mock API server running on http://localhost:${PORT}`);
});
