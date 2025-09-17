using System;
using System.Collections.Generic;
using System.Linq;
using AutomotiveWorkshop.Application.DTOs;
using AutomotiveWorkshop.Application.Interfaces;
using AutomotiveWorkshop.Domain.Entities;
using AutomotiveWorkshop.Domain.Interfaces;

namespace AutomotiveWorkshop.Application.Services
{
    public class WorkshopBookingService : IWorkshopBookingService
    {
        private readonly IWorkshopBookingRepository _bookingRepository;
        private readonly IVehicleRepository _vehicleRepository;
        private readonly ICustomerRepository _customerRepository;

        public WorkshopBookingService(
            IWorkshopBookingRepository bookingRepository,
            IVehicleRepository vehicleRepository,
            ICustomerRepository customerRepository)
        {
            _bookingRepository = bookingRepository;
            _vehicleRepository = vehicleRepository;
            _customerRepository = customerRepository;
        }

        public IEnumerable<WorkshopBookingDto> GetAllBookings()
        {
            var bookings = _bookingRepository.GetAll();
            return bookings.Select(MapToDto);
        }

        public WorkshopBookingDto GetBookingById(int id)
        {
            var booking = _bookingRepository.GetById(id);
            return booking != null ? MapToDto(booking) : null;
        }

        public IEnumerable<WorkshopBookingDto> GetBookingsByDate(DateTime date)
        {
            var bookings = _bookingRepository.GetByDate(date);
            return bookings.Select(MapToDto);
        }

        public IEnumerable<WorkshopBookingDto> GetBookingsByVehicleId(int vehicleId)
        {
            var bookings = _bookingRepository.GetByVehicleId(vehicleId);
            return bookings.Select(MapToDto);
        }

        public bool IsSlotAvailable(DateTime date, int slotNumber)
        {
            return _bookingRepository.IsSlotAvailable(date, slotNumber);
        }

        public int GetAvailableSlotsCount(DateTime date)
        {
            return _bookingRepository.GetAvailableSlotsCount(date);
        }

        public void AddBooking(WorkshopBookingDto bookingDto)
        {
            var booking = MapToEntity(bookingDto);
            _bookingRepository.Add(booking);
        }

        public void UpdateBooking(WorkshopBookingDto bookingDto)
        {
            var booking = MapToEntity(bookingDto);
            _bookingRepository.Update(booking);
        }

        public void DeleteBooking(int id)
        {
            _bookingRepository.Delete(id);
        }

        private WorkshopBookingDto MapToDto(WorkshopBooking booking)
        {
            var vehicle = _vehicleRepository.GetById(booking.VehicleId);
            var customer = vehicle != null ? _customerRepository.GetById(vehicle.CustomerId) : null;

            return new WorkshopBookingDto
            {
                Id = booking.Id,
                BookingDate = booking.BookingDate,
                SlotNumber = booking.SlotNumber,
                Description = booking.Description,
                VehicleId = booking.VehicleId,
                VehicleMake = vehicle?.Make,
                VehicleModel = vehicle?.Model,
                LicensePlate = vehicle?.LicensePlate,
                CustomerId = vehicle?.CustomerId ?? 0,
                CustomerName = customer?.Name
            };
        }

        private WorkshopBooking MapToEntity(WorkshopBookingDto bookingDto)
        {
            return new WorkshopBooking
            {
                Id = bookingDto.Id,
                BookingDate = bookingDto.BookingDate,
                SlotNumber = bookingDto.SlotNumber,
                Description = bookingDto.Description,
                VehicleId = bookingDto.VehicleId
            };
        }
    }
}