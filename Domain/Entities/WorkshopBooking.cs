using System;

namespace AutomotiveWorkshop.Domain.Entities
{
    public class WorkshopBooking
    {
        public int Id { get; set; }
        public DateTime BookingDate { get; set; }
        public int SlotNumber { get; set; } // 1-4 slots per day
        public string Description { get; set; }
        
        public int VehicleId { get; set; }
        public Vehicle Vehicle { get; set; }
    }
}