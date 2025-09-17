using System;
using AutomotiveWorkshop.Application.Interfaces;
using AutomotiveWorkshop.Application.Services;
using AutomotiveWorkshop.Domain.Interfaces;
using AutomotiveWorkshop.Infrastructure.Data;
using AutomotiveWorkshop.Infrastructure.Repositories;
using AutomotiveWorkshop.Presentation.UI;

namespace AutomotiveWorkshop.Presentation
{
    class Program
    {
        static void Main(string[] args)
        {
            // Seed data
            InMemoryData.SeedData();

            // Set up repositories
            ICustomerRepository customerRepository = new CustomerRepository();
            IVehicleRepository vehicleRepository = new VehicleRepository();
            IWorkshopBookingRepository bookingRepository = new WorkshopBookingRepository();

            // Set up services
            ICustomerService customerService = new CustomerService(customerRepository);
            IVehicleService vehicleService = new VehicleService(vehicleRepository, customerRepository);
            IWorkshopBookingService bookingService = new WorkshopBookingService(bookingRepository, vehicleRepository, customerRepository);

            // Create UI manager
            var uiManager = new UIManager(customerService, vehicleService, bookingService);

            // Run the application
            uiManager.Run();
        }
    }
}