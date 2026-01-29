using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using VMS.Api.Data;
using VMS.Api.DTOs;
using VMS.Api.Models;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class VendorController : ControllerBase
{
    private readonly AppDbContext _context;

    public VendorController(AppDbContext context)
    {
        _context = context;
    }

    // GET: api/vendor
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var vendors = await _context.Vendors
            .Where(v => v.IsActive)
            .Select(v => new VendorReadDto
            {
                Id = v.Id,
                Name = v.Name,
                Email = v.Email,
                Phone = v.Phone,
                CompanyName = v.CompanyName,
                IsActive = v.IsActive
            })
            .ToListAsync();

        return Ok(vendors);
    }

    // GET: api/vendor/5
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var vendor = await _context.Vendors.FindAsync(id);

        if (vendor == null || !vendor.IsActive)
            return NotFound();

        return Ok(new VendorReadDto
        {
            Id = vendor.Id,
            Name = vendor.Name,
            Email = vendor.Email,
            Phone = vendor.Phone,
            CompanyName = vendor.CompanyName,
            IsActive = vendor.IsActive
        });
    }

    // POST: api/vendor
    [HttpPost]
    public async Task<IActionResult> Create(VendorCreateDto dto)
    {
        var vendor = new Vendor
        {
            Name = dto.Name,
            Email = dto.Email,
            Phone = dto.Phone,
            CompanyName = dto.CompanyName
        };

        _context.Vendors.Add(vendor);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetById), new { id = vendor.Id }, vendor.Id);
    }

    // PUT: api/vendor/5
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, VendorCreateDto dto)
    {
        var vendor = await _context.Vendors.FindAsync(id);

        if (vendor == null)
            return NotFound();

        vendor.Name = dto.Name;
        vendor.Email = dto.Email;
        vendor.Phone = dto.Phone;
        vendor.CompanyName = dto.CompanyName;

        await _context.SaveChangesAsync();
        return NoContent();
    }

    // DELETE: api/vendor/5 (soft delete)
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var vendor = await _context.Vendors.FindAsync(id);

        if (vendor == null)
            return NotFound();

        vendor.IsActive = false;
        await _context.SaveChangesAsync();

        return NoContent();
    }
}
