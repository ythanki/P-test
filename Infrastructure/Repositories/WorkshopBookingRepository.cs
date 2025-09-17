using System;
using System.Collections.Generic;
using System.Linq;
using AutomotiveWorkshop.Domain.Entities;
using AutomotiveWorkshop.Domain.Interfaces;
using AutomotiveWorkshop.Infrastructure.Data;

namespace AutomotiveWorkshop.Infrastructure.Repositories
{
    public class WorkshopBookingRepository : IWorkshopBookingRepository
    {
        private const int MaxSlotsPerDay = 4;

        public IEnumerable<WorkshopBooking> GetAll()
        {
            return InMemoryData.WorkshopBookings;
        }

        public WorkshopBooking GetById(int id)
        {
            return InMemoryData.WorkshopBookings.FirstOrDefault(b => b.Id == id);
        }

        public IEnumerable<WorkshopBooking> GetByDate(DateTime date)
        {
            return InMemoryData.WorkshopBookings
                .Where(b => b.BookingDate.Date == date.Date)
                .ToList();
        }

        public IEnumerable<WorkshopBooking> GetByVehicleId(int vehicleId)
        {
            return InMemoryData.WorkshopBookings
                .Where(b => b.VehicleId == vehicleId)
                .ToList();
        }

        public bool IsSlotAvailable(DateTime date, int slotNumber)
        {
            if (slotNumber < 1 || slotNumber > MaxSlotsPerDay)
                return false;

            return !InMemoryData.WorkshopBookings
                .Any(b => b.BookingDate.Date == date.Date && b.SlotNumber == slotNumber);
        }

        public int GetAvailableSlotsCount(DateTime date)
        {
            var bookedSlots = InMemoryData.WorkshopBookings
                .Count(b => b.BookingDate.Date == date.Date);

            return MaxSlotsPerDay - bookedSlots;
        }

        public void Add(WorkshopBooking booking)
        {
            if (booking == null)
                throw new ArgumentNullException(nameof(booking));

            if (!IsSlotAvailable(booking.BookingDate, booking.SlotNumber))
                throw new InvalidOperationException($"Slot {booking.SlotNumber} is not available on {booking.BookingDate.ToShortDateString()}");

            // Generate new ID
            var maxId = InMemoryData.WorkshopBookings.Count > 0 ? InMemoryData.WorkshopBookings.Max(b => b.Id) : 0;
            booking.Id = maxId + 1;

            InMemoryData.WorkshopBookings.Add(booking);
        }

        public void Update(WorkshopBooking booking)
        {
            if (booking == null)
                throw new ArgumentNullException(nameof(booking));

            var existingBooking = GetById(booking.Id);
            if (existingBooking == null)
                throw new InvalidOperationException($"Booking with ID {booking.Id} not found.");

            // Check if the slot is available (if changing date or slot)
            if (existingBooking.BookingDate != booking.BookingDate || existingBooking.SlotNumber != booking.SlotNumber)
            {
                if (!IsSlotAvailable(booking.BookingDate, booking.SlotNumber))
                    throw new InvalidOperationException($"Slot {booking.SlotNumber} is not available on {booking.BookingDate.ToShortDateString()}");
            }

            // Update properties
            var index = InMemoryData.WorkshopBookings.IndexOf(existingBooking);
            InMemoryData.WorkshopBookings[index] = booking;
        }

        public void Delete(int id)
        {
            var booking = GetById(id);
            if (booking != null)
            {
                InMemoryData.WorkshopBookings.Remove(booking);
            }
        }
    }
}