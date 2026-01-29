using Microsoft.EntityFrameworkCore;
using VMS.Api.Models;

namespace VMS.Api.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
           
        }

        public DbSet<Vendor> Vendors { get; set; }
        public DbSet<User> Users { get; set; }

    }
}
