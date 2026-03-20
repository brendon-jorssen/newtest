using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TimeTracker.API.Data;
using TimeTracker.API.Models;
using System.Globalization;

namespace TimeTracker.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TimeEntriesController : ControllerBase
{
    private readonly TimeTrackerDbContext _context;

    public TimeEntriesController(TimeTrackerDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<PagedResult<TimeEntryGrouped>>> GetTimeEntries(
        [FromQuery] TimeEntryFilter filter)
    {
        var query = _context.TimeEntries.AsQueryable();

        // Filter by year
        query = query.Where(e => e.Date.Year == filter.Year);

        // Filter by week
        var (weekStart, weekEnd) = GetWeekDates(filter.Year, filter.Week);
        query = query.Where(e => e.Date >= weekStart && e.Date <= weekEnd);

        // Filter by client
        if (!string.IsNullOrEmpty(filter.Client) && filter.Client != "ALL")
        {
            query = query.Where(e => e.Client == filter.Client);
        }

        // Filter by active SRs
        if (filter.ActiveSRsOnly)
        {
            query = query.Where(e => e.IsActiveSR);
        }

        // Filter by user
        if (!string.IsNullOrEmpty(filter.FilterUser))
        {
            query = query.Where(e => e.FullName.Contains(filter.FilterUser));
        }

        var allEntries = await query.ToListAsync();
        var grandTotal = allEntries.Sum(e => e.Clocked);

        // Group by user then by date
        var grouped = allEntries
            .GroupBy(e => new { e.FullName, e.Email })
            .Select(userGroup => new TimeEntryGrouped
            {
                FullName = userGroup.Key.FullName,
                Email = userGroup.Key.Email,
                TotalClocked = userGroup.Sum(e => e.Clocked),
                DateGroups = userGroup
                    .GroupBy(e => e.Date.Date)
                    .OrderBy(dg => dg.Key)
                    .Select(dateGroup => new DateGroup
                    {
                        Date = dateGroup.Key,
                        TotalClocked = dateGroup.Sum(e => e.Clocked),
                        Entries = dateGroup.OrderBy(e => e.EntryId).ToList()
                    })
                    .ToList()
            })
            .OrderBy(g => g.FullName)
            .ToList();

        var totalCount = grouped.Count;
        var paged = grouped
            .Skip((filter.Page - 1) * filter.PageSize)
            .Take(filter.PageSize)
            .ToList();

        return Ok(new PagedResult<TimeEntryGrouped>
        {
            Items = paged,
            TotalCount = totalCount,
            Page = filter.Page,
            PageSize = filter.PageSize,
            GrandTotal = grandTotal
        });
    }

    [HttpGet("clients")]
    public async Task<ActionResult<List<string>>> GetClients()
    {
        var clients = await _context.TimeEntries
            .Select(e => e.Client)
            .Distinct()
            .OrderBy(c => c)
            .ToListAsync();

        return Ok(clients);
    }

    [HttpGet("users")]
    public async Task<ActionResult<List<object>>> GetUsers()
    {
        var users = await _context.TimeEntries
            .Select(e => new { e.FullName, e.Email })
            .Distinct()
            .OrderBy(u => u.FullName)
            .ToListAsync();

        return Ok(users);
    }

    [HttpGet("weeks/{year}")]
    public ActionResult<List<WeekOption>> GetWeeks(int year)
    {
        var weeks = new List<WeekOption>();
        var jan1 = new DateTime(year, 1, 1);

        // Find the Monday of the week containing Jan 1
        var startOfFirstWeek = jan1.AddDays(-(int)jan1.DayOfWeek + (int)DayOfWeek.Monday);
        if (jan1.DayOfWeek == DayOfWeek.Sunday)
            startOfFirstWeek = jan1.AddDays(-6);

        // Start from the last Monday of previous year if Jan 1 is not Monday
        var currentStart = startOfFirstWeek;
        if (currentStart > jan1)
            currentStart = currentStart.AddDays(-7);

        for (int i = 1; i <= 53; i++)
        {
            var weekEnd = currentStart.AddDays(6);
            weeks.Add(new WeekOption
            {
                WeekNumber = i,
                Label = $"[ {i} ] {currentStart:dd-MMM-yyyy} to {weekEnd:dd-MMM-yyyy}",
                StartDate = currentStart,
                EndDate = weekEnd
            });

            currentStart = currentStart.AddDays(7);
            if (currentStart.Year > year && currentStart.Month > 1)
                break;
        }

        return Ok(weeks);
    }

    [HttpGet("export")]
    public async Task<IActionResult> ExportTimeCards([FromQuery] TimeEntryFilter filter)
    {
        var query = _context.TimeEntries.AsQueryable();

        query = query.Where(e => e.Date.Year == filter.Year);

        var (weekStart, weekEnd) = GetWeekDates(filter.Year, filter.Week);
        query = query.Where(e => e.Date >= weekStart && e.Date <= weekEnd);

        if (!string.IsNullOrEmpty(filter.Client) && filter.Client != "ALL")
            query = query.Where(e => e.Client == filter.Client);

        if (filter.ActiveSRsOnly)
            query = query.Where(e => e.IsActiveSR);

        if (!string.IsNullOrEmpty(filter.FilterUser))
            query = query.Where(e => e.FullName.Contains(filter.FilterUser));

        var entries = await query.OrderBy(e => e.FullName).ThenBy(e => e.Date).ToListAsync();

        var csv = "ID,Ref ID,Subject,Status,Operator,Charged,Clocked,Estimate,Var,PO,Full Name,Date,Client\n";
        foreach (var e in entries)
        {
            csv += $"{e.EntryId},{e.RefId},\"{e.Subject}\",{e.Status},{e.Operator},{e.Charged},{e.Clocked},{e.Estimate},{e.Variance},{e.PurchaseOrder},\"{e.FullName}\",{e.Date:yyyy-MM-dd},{e.Client}\n";
        }

        return File(System.Text.Encoding.UTF8.GetBytes(csv), "text/csv", "time-cards.csv");
    }

    [HttpGet("summary")]
    public async Task<ActionResult<object>> GetSRSummary([FromQuery] TimeEntryFilter filter)
    {
        var query = _context.TimeEntries.AsQueryable();

        query = query.Where(e => e.Date.Year == filter.Year);

        var (weekStart, weekEnd) = GetWeekDates(filter.Year, filter.Week);
        query = query.Where(e => e.Date >= weekStart && e.Date <= weekEnd);

        if (!string.IsNullOrEmpty(filter.Client) && filter.Client != "ALL")
            query = query.Where(e => e.Client == filter.Client);

        var entries = await query.ToListAsync();

        var summary = entries
            .GroupBy(e => new { e.EntryId, e.Subject, e.Status })
            .Select(g => new
            {
                g.Key.EntryId,
                g.Key.Subject,
                g.Key.Status,
                TotalClocked = g.Sum(e => e.Clocked),
                TotalCharged = g.Sum(e => e.Charged),
                TotalEstimate = g.Sum(e => e.Estimate)
            })
            .OrderBy(s => s.EntryId)
            .ToList();

        return Ok(summary);
    }

    private static (DateTime start, DateTime end) GetWeekDates(int year, int weekNumber)
    {
        var jan1 = new DateTime(year, 1, 1);
        var startOfFirstWeek = jan1.AddDays(-(int)jan1.DayOfWeek + (int)DayOfWeek.Monday);
        if (jan1.DayOfWeek == DayOfWeek.Sunday)
            startOfFirstWeek = jan1.AddDays(-6);

        if (startOfFirstWeek > jan1)
            startOfFirstWeek = startOfFirstWeek.AddDays(-7);

        var weekStart = startOfFirstWeek.AddDays((weekNumber - 1) * 7);
        var weekEnd = weekStart.AddDays(6);

        return (weekStart, weekEnd);
    }
}
