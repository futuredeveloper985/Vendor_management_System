using System.ComponentModel.DataAnnotations;

namespace VMS.Api.DTOs
{
    public class VendorCreateDto
    {
        [Required]
        public string Name { get; set; }

        [Required, EmailAddress]
        public string Email { get; set; }

        public string Phone { get; set; }
        public string CompanyName { get; set; }
    }
}
