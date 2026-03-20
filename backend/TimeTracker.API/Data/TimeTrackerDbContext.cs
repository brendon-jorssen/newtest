using Microsoft.EntityFrameworkCore;
using TimeTracker.API.Models;

namespace TimeTracker.API.Data;

public class TimeTrackerDbContext : DbContext
{
    public TimeTrackerDbContext(DbContextOptions<TimeTrackerDbContext> options) : base(options) { }

    public DbSet<TimeEntry> TimeEntries => Set<TimeEntry>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<TimeEntry>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Charged).HasColumnType("decimal(10,2)");
            entity.Property(e => e.Clocked).HasColumnType("decimal(10,2)");
            entity.Property(e => e.Estimate).HasColumnType("decimal(10,2)");
            entity.Property(e => e.Variance).HasColumnType("decimal(10,2)");
        });

        // Seed data
        modelBuilder.Entity<TimeEntry>().HasData(
            new TimeEntry
            {
                Id = 1,
                EntryId = "V1-02507",
                RefId = "25-02507",
                Subject = "V1A - Business Support 2025",
                Status = "Complete",
                Operator = "V1A",
                Charged = 0,
                Clocked = 4.50m,
                Estimate = 0,
                Variance = -4.50m,
                PurchaseOrder = "",
                FullName = "Jorssen, Peter",
                Email = "pjorssen@prodigalsonventures.com",
                Date = new DateTime(2025, 3, 18),
                Client = "V1A",
                IsActiveSR = true
            },
            new TimeEntry
            {
                Id = 2,
                EntryId = "V1-02508",
                RefId = "25-02508",
                Subject = "V1A - Infrastructure Maintenance",
                Status = "In Progress",
                Operator = "V1A",
                Charged = 0,
                Clocked = 2.25m,
                Estimate = 4.00m,
                Variance = 1.75m,
                PurchaseOrder = "PO-1234",
                FullName = "Jorssen, Peter",
                Email = "pjorssen@prodigalsonventures.com",
                Date = new DateTime(2025, 3, 19),
                Client = "V1A",
                IsActiveSR = true
            },
            new TimeEntry
            {
                Id = 3,
                EntryId = "AC-01022",
                RefId = "25-01022",
                Subject = "ACME - Network Setup",
                Status = "Complete",
                Operator = "ACME",
                Charged = 3.00m,
                Clocked = 3.00m,
                Estimate = 3.00m,
                Variance = 0,
                PurchaseOrder = "",
                FullName = "Smith, John",
                Email = "jsmith@prodigalsonventures.com",
                Date = new DateTime(2025, 3, 18),
                Client = "ACME",
                IsActiveSR = true
            },
            new TimeEntry
            {
                Id = 4,
                EntryId = "AC-01023",
                RefId = "25-01023",
                Subject = "ACME - Server Migration",
                Status = "In Progress",
                Operator = "ACME",
                Charged = 0,
                Clocked = 6.00m,
                Estimate = 8.00m,
                Variance = 2.00m,
                PurchaseOrder = "PO-5678",
                FullName = "Smith, John",
                Email = "jsmith@prodigalsonventures.com",
                Date = new DateTime(2025, 3, 18),
                Client = "ACME",
                IsActiveSR = true
            }
        );
    }
}
