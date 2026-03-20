namespace TimeTracker.API.Models;

public class TimeEntry
{
    public int Id { get; set; }
    public string EntryId { get; set; } = string.Empty;
    public string RefId { get; set; } = string.Empty;
    public string Subject { get; set; } = string.Empty;
    public string Status { get; set; } = string.Empty;
    public string Operator { get; set; } = string.Empty;
    public decimal Charged { get; set; }
    public decimal Clocked { get; set; }
    public decimal Estimate { get; set; }
    public decimal Variance { get; set; }
    public string PurchaseOrder { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public DateTime Date { get; set; }
    public string Client { get; set; } = string.Empty;
    public bool IsActiveSR { get; set; }
}

public class TimeEntryGrouped
{
    public string FullName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public decimal TotalClocked { get; set; }
    public List<DateGroup> DateGroups { get; set; } = new();
}

public class DateGroup
{
    public DateTime Date { get; set; }
    public decimal TotalClocked { get; set; }
    public List<TimeEntry> Entries { get; set; } = new();
}

public class TimeEntryFilter
{
    public string ViewBy { get; set; } = "UserByDay";
    public int Year { get; set; } = DateTime.Now.Year;
    public int Week { get; set; } = 1;
    public string? Client { get; set; }
    public bool ActiveSRsOnly { get; set; }
    public string? FilterUser { get; set; }
    public string? SortBy { get; set; }
    public string? SortDirection { get; set; }
    public int Page { get; set; } = 1;
    public int PageSize { get; set; } = 10;
}

public class PagedResult<T>
{
    public List<T> Items { get; set; } = new();
    public int TotalCount { get; set; }
    public int Page { get; set; }
    public int PageSize { get; set; }
    public int TotalPages => (int)Math.Ceiling((double)TotalCount / PageSize);
    public decimal GrandTotal { get; set; }
}

public class WeekOption
{
    public int WeekNumber { get; set; }
    public string Label { get; set; } = string.Empty;
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
}
