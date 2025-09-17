using System;

namespace AutomotiveWorkshop.Application.DTOs
{
    public class VehicleDto
    {
        public int Id { get; set; }
        public string Make { get; set; }
        public string Model { get; set; }
        public int Year { get; set; }
        public string LicensePlate { get; set; }
        public DateTime LastServiceDate { get; set; }
        public DateTime NextServiceDueDate { get; set; }
        public int CustomerId { get; set; }
        public string CustomerName { get; set; }
    }
}