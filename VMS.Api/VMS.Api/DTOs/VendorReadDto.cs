namespace VMS.Api.DTOs
{
    public class VendorReadDto
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Email { get; set; }
        public string Phone { get; set; }
        public string CompanyName { get; set; }
        public bool IsActive { get; set; }
    }
}
