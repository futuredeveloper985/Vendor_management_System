using VMS.Api.Models;

namespace VMS.Api.Data
{
    public class DbSeeder
    {
        public static void SeedAdmin(AppDbContext context)
        {

            if (!context.Users.Any(u => u.Role == "Admin"))
            {
                var admin = new User
                {
                    FullName = "Admin User",
                    Email = "admin@vms.com",
                    PasswordHash = PasswordService.HashPassword("Admin@123"),
                    Role = "Admin"
                };

                context.Users.Add(admin);
                context.SaveChanges();
            }
        }
        }
}
