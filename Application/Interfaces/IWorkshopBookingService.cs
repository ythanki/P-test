using System;
using System.Collections.Generic;
using AutomotiveWorkshop.Application.DTOs;

namespace AutomotiveWorkshop.Application.Interfaces
{
    public interface IWorkshopBookingService
    {
        IEnumerable<WorkshopBookingDto> GetAllBookings();
        WorkshopBookingDto GetBookingById(int id);
        IEnumerable<WorkshopBookingDto> GetBookingsByDate(DateTime date);
        IEnumerable<WorkshopBookingDto> GetBookingsByVehicleId(int vehicleId);
        bool IsSlotAvailable(DateTime date, int slotNumber);
        int GetAvailableSlotsCount(DateTime date);
        void AddBooking(WorkshopBookingDto bookingDto);
        void UpdateBooking(WorkshopBookingDto bookingDto);
        void DeleteBooking(int id);
    }
}