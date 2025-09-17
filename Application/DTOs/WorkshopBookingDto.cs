using System;

namespace AutomotiveWorkshop.Application.DTOs
{
    public class WorkshopBookingDto
    {
        public int Id { get; set; }
        public DateTime BookingDate { get; set; }
        public int SlotNumber { get; set; }
        public string Description { get; set; }
        public int VehicleId { get; set; }
        public string VehicleMake { get; set; }
        public string VehicleModel { get; set; }
        public string LicensePlate { get; set; }
        public int CustomerId { get; set; }
        public string CustomerName { get; set; }
    }
}