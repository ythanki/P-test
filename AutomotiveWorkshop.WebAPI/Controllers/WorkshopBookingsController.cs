using Microsoft.AspNetCore.Mvc;
using AutomotiveWorkshop.Application.DTOs;
using AutomotiveWorkshop.Application.Interfaces;
using System.Collections.Generic;
using System;

namespace AutomotiveWorkshop.WebAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class WorkshopBookingsController : ControllerBase
    {
        private readonly IWorkshopBookingService _bookingService;

        public WorkshopBookingsController(IWorkshopBookingService bookingService)
        {
            _bookingService = bookingService;
        }

        // GET: api/WorkshopBookings
        [HttpGet]
        public ActionResult<IEnumerable<WorkshopBookingDto>> GetAllBookings()
        {
            var bookings = _bookingService.GetAllBookings();
            return Ok(bookings);
        }

        // GET: api/WorkshopBookings/5
        [HttpGet("{id}")]
        public ActionResult<WorkshopBookingDto> GetBooking(int id)
        {
            var booking = _bookingService.GetBookingById(id);
            if (booking == null)
            {
                return NotFound();
            }
            return Ok(booking);
        }

        // GET: api/WorkshopBookings/date/2023-05-15
        [HttpGet("date/{date}")]
        public ActionResult<IEnumerable<WorkshopBookingDto>> GetBookingsByDate(DateTime date)
        {
            var bookings = _bookingService.GetBookingsByDate(date);
            return Ok(bookings);
        }

        // GET: api/WorkshopBookings/vehicle/5
        [HttpGet("vehicle/{vehicleId}")]
        public ActionResult<IEnumerable<WorkshopBookingDto>> GetBookingsByVehicle(int vehicleId)
        {
            var bookings = _bookingService.GetBookingsByVehicleId(vehicleId);
            return Ok(bookings);
        }

        // GET: api/WorkshopBookings/check-slot?date=2023-05-15&slotNumber=3
        [HttpGet("check-slot")]
        public ActionResult<bool> CheckSlotAvailability(DateTime date, int slotNumber)
        {
            if (slotNumber < 1 || slotNumber > 8)
            {
                return BadRequest("Slot number must be between 1 and 8");
            }

            var isAvailable = _bookingService.IsSlotAvailable(date, slotNumber);
            return Ok(isAvailable);
        }

        // GET: api/WorkshopBookings/available-slots?date=2023-05-15
        [HttpGet("available-slots")]
        public ActionResult<IEnumerable<int>> GetAvailableSlots(DateTime date)
        {
            var availableSlots = _bookingService.GetAvailableSlotsCount(date);
            return Ok(availableSlots);
        }

        // POST: api/WorkshopBookings
        //[HttpPost]
        //public ActionResult<WorkshopBookingDto> CreateBooking(WorkshopBookingDto bookingDto)
        //{
        //    if (bookingDto == null)
        //    {
        //        return BadRequest();
        //    }

        //    if (!_bookingService.IsSlotAvailable(bookingDto.BookingDate, bookingDto.SlotNumber))
        //    {
        //        return BadRequest($"Slot {bookingDto.SlotNumber} is not available on {bookingDto.BookingDate.ToShortDateString()}");
        //    }

        //    var createdBooking = _bookingService.AddBooking(bookingDto);
        //    return CreatedAtAction(nameof(GetBooking), new { id = createdBooking.Id }, createdBooking);
        //}

        // PUT: api/WorkshopBookings/5
        [HttpPut("{id}")]
        public IActionResult UpdateBooking(int id, WorkshopBookingDto bookingDto)
        {
            if (bookingDto == null || id != bookingDto.Id)
            {
                return BadRequest();
            }

            var existingBooking = _bookingService.GetBookingById(id);
            if (existingBooking == null)
            {
                return NotFound();
            }

            // Check if the slot is available (if date or slot has changed)
            if ((existingBooking.BookingDate != bookingDto.BookingDate || 
                 existingBooking.SlotNumber != bookingDto.SlotNumber) && 
                !_bookingService.IsSlotAvailable(bookingDto.BookingDate, bookingDto.SlotNumber))
            {
                return BadRequest($"Slot {bookingDto.SlotNumber} is not available on {bookingDto.BookingDate.ToShortDateString()}");
            }

            _bookingService.UpdateBooking(bookingDto);
            return NoContent();
        }

        // DELETE: api/WorkshopBookings/5
        [HttpDelete("{id}")]
        public IActionResult DeleteBooking(int id)
        {
            var existingBooking = _bookingService.GetBookingById(id);
            if (existingBooking == null)
            {
                return NotFound();
            }

            _bookingService.DeleteBooking(id);
            return NoContent();
        }
    }
}