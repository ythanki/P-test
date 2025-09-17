using System;

namespace AutomotiveWorkshop.Domain.Entities
{
    public class Vehicle
    {
        public int Id { get; set; }
        public string Make { get; set; }
        public string Model { get; set; }
        public int Year { get; set; }
        public string LicensePlate { get; set; }
        public DateTime LastServiceDate { get; set; }
        public DateTime NextServiceDueDate { get; set; }
        
        public int CustomerId { get; set; }
        public Customer Customer { get; set; }
    }
}