using System;
using System.Collections.Generic;
using AutomotiveWorkshop.Domain.Entities;

namespace AutomotiveWorkshop.Domain.Interfaces
{
    public interface IWorkshopBookingRepository
    {
        IEnumerable<WorkshopBooking> GetAll();
        WorkshopBooking GetById(int id);
        IEnumerable<WorkshopBooking> GetByDate(DateTime date);
        IEnumerable<WorkshopBooking> GetByVehicleId(int vehicleId);
        bool IsSlotAvailable(DateTime date, int slotNumber);
        int GetAvailableSlotsCount(DateTime date);
        void Add(WorkshopBooking booking);
        void Update(WorkshopBooking booking);
        void Delete(int id);
    }
}