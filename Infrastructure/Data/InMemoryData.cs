using System;
using System.Collections.Generic;
using AutomotiveWorkshop.Domain.Entities;

namespace AutomotiveWorkshop.Infrastructure.Data
{
    public static class InMemoryData
    {
        public static List<Customer> Customers { get; set; } = new List<Customer>();
        public static List<Vehicle> Vehicles { get; set; } = new List<Vehicle>();
        public static List<WorkshopBooking> WorkshopBookings { get; set; } = new List<WorkshopBooking>();

        public static void SeedData()
        {
            // Add sample customers
            Customers.Add(new Customer { Id = 1, Name = "John Smith", Email = "john@example.com", Phone = "555-1234", Address = "123 Main St" });
            Customers.Add(new Customer { Id = 2, Name = "Jane Doe", Email = "jane@example.com", Phone = "555-5678", Address = "456 Oak Ave" });
            Customers.Add(new Customer { Id = 3, Name = "Bob Johnson", Email = "bob@example.com", Phone = "555-9012", Address = "789 Pine Rd" });

            // Add sample vehicles
            Vehicles.Add(new Vehicle { 
                Id = 1, 
                Make = "Toyota", 
                Model = "Camry", 
                Year = 2018, 
                LicensePlate = "ABC123", 
                LastServiceDate = DateTime.Now.AddMonths(-5), 
                NextServiceDueDate = DateTime.Now.AddDays(5), 
                CustomerId = 1 
            });
            
            Vehicles.Add(new Vehicle { 
                Id = 2, 
                Make = "Honda", 
                Model = "Civic", 
                Year = 2020, 
                LicensePlate = "XYZ789", 
                LastServiceDate = DateTime.Now.AddMonths(-3), 
                NextServiceDueDate = DateTime.Now.AddDays(3), 
                CustomerId = 1 
            });
            
            Vehicles.Add(new Vehicle { 
                Id = 3, 
                Make = "Ford", 
                Model = "Focus", 
                Year = 2019, 
                LicensePlate = "DEF456", 
                LastServiceDate = DateTime.Now.AddMonths(-6), 
                NextServiceDueDate = DateTime.Now.AddDays(10), 
                CustomerId = 2 
            });
            
            Vehicles.Add(new Vehicle { 
                Id = 4, 
                Make = "Chevrolet", 
                Model = "Malibu", 
                Year = 2017, 
                LicensePlate = "GHI789", 
                LastServiceDate = DateTime.Now.AddMonths(-11), 
                NextServiceDueDate = DateTime.Now.AddDays(-5), 
                CustomerId = 3 
            });

            // Add sample workshop bookings
            WorkshopBookings.Add(new WorkshopBooking { 
                Id = 1, 
                BookingDate = DateTime.Now.Date.AddDays(1), 
                SlotNumber = 1, 
                Description = "Regular maintenance", 
                VehicleId = 1 
            });
            
            WorkshopBookings.Add(new WorkshopBooking { 
                Id = 2, 
                BookingDate = DateTime.Now.Date.AddDays(1), 
                SlotNumber = 2, 
                Description = "Oil change", 
                VehicleId = 3 
            });
        }
    }
}