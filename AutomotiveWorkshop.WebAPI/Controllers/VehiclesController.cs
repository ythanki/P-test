using Microsoft.AspNetCore.Mvc;
using AutomotiveWorkshop.Application.DTOs;
using AutomotiveWorkshop.Application.Interfaces;
using System.Collections.Generic;
using System;

namespace AutomotiveWorkshop.WebAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class VehiclesController : ControllerBase
    {
        private readonly IVehicleService _vehicleService;

        public VehiclesController(IVehicleService vehicleService)
        {
            _vehicleService = vehicleService;
        }

        // GET: api/Vehicles
        [HttpGet]
        public ActionResult<IEnumerable<VehicleDto>> GetAllVehicles()
        {
            var vehicles = _vehicleService.GetAllVehicles();
            return Ok(vehicles);
        }

        // GET: api/Vehicles/5
        [HttpGet("{id}")]
        public ActionResult<VehicleDto> GetVehicle(int id)
        {
            var vehicle = _vehicleService.GetVehicleById(id);
            if (vehicle == null)
            {
                return NotFound();
            }
            return Ok(vehicle);
        }

        // GET: api/Vehicles/customer/5
        [HttpGet("customer/{customerId}")]
        public ActionResult<IEnumerable<VehicleDto>> GetVehiclesByCustomer(int customerId)
        {
            var vehicles = _vehicleService.GetVehiclesByCustomerId(customerId);
            return Ok(vehicles);
        }

        //// GET: api/Vehicles/due-service
        //[HttpGet("due-service")]
        //public ActionResult<IEnumerable<VehicleDto>> GetVehiclesDueForService()
        //{
        //    var vehicles = _vehicleService.GetVehiclesDueForService();
        //    return Ok(vehicles);
        //}

        // POST: api/Vehicles
        [HttpPost]
        public ActionResult<VehicleDto> CreateVehicle(VehicleDto vehicleDto)
        {
            if (vehicleDto == null)
            {
                return BadRequest();
            }

            var createdVehicle = _vehicleService.AddVehicle(vehicleDto);
            return CreatedAtAction(nameof(GetVehicle), new { id = createdVehicle.Id }, createdVehicle);
        }

        // PUT: api/Vehicles/5
        [HttpPut("{id}")]
        public IActionResult UpdateVehicle(int id, VehicleDto vehicleDto)
        {
            if (vehicleDto == null || id != vehicleDto.Id)
            {
                return BadRequest();
            }

            var existingVehicle = _vehicleService.GetVehicleById(id);
            if (existingVehicle == null)
            {
                return NotFound();
            }

            _vehicleService.UpdateVehicle(vehicleDto);
            return NoContent();
        }

        // DELETE: api/Vehicles/5
        [HttpDelete("{id}")]
        public IActionResult DeleteVehicle(int id)
        {
            var existingVehicle = _vehicleService.GetVehicleById(id);
            if (existingVehicle == null)
            {
                return NotFound();
            }

            _vehicleService.DeleteVehicle(id);
            return NoContent();
        }
    }
}