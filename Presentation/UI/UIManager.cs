using System;
using System.Collections.Generic;
using System.Linq;
using AutomotiveWorkshop.Application.DTOs;
using AutomotiveWorkshop.Application.Interfaces;

namespace AutomotiveWorkshop.Presentation.UI
{
    public class UIManager
    {
        private readonly ICustomerService _customerService;
        private readonly IVehicleService _vehicleService;
        private readonly IWorkshopBookingService _bookingService;

        public UIManager(
            ICustomerService customerService,
            IVehicleService vehicleService,
            IWorkshopBookingService bookingService)
        {
            _customerService = customerService;
            _vehicleService = vehicleService;
            _bookingService = bookingService;
        }

        public void Run()
        {
            bool exit = false;

            while (!exit)
            {
                Console.Clear();
                Console.WriteLine("===== Automotive Workshop Management System =====");
                Console.WriteLine("1. Customer Management");
                Console.WriteLine("2. Vehicle Management");
                Console.WriteLine("3. Workshop Booking Management");
                Console.WriteLine("4. Exit");
                Console.Write("\nSelect an option: ");

                string input = Console.ReadLine();

                switch (input)
                {
                    case "1":
                        CustomerMenu();
                        break;
                    case "2":
                        VehicleMenu();
                        break;
                    case "3":
                        BookingMenu();
                        break;
                    case "4":
                        exit = true;
                        break;
                    default:
                        Console.WriteLine("Invalid option. Press any key to continue...");
                        Console.ReadKey();
                        break;
                }
            }
        }

        private void CustomerMenu()
        {
            bool back = false;

            while (!back)
            {
                Console.Clear();
                Console.WriteLine("===== Customer Management =====");
                Console.WriteLine("1. View All Customers");
                Console.WriteLine("2. Search Customers");
                Console.WriteLine("3. Add New Customer");
                Console.WriteLine("4. Back to Main Menu");
                Console.Write("\nSelect an option: ");

                string input = Console.ReadLine();

                switch (input)
                {
                    case "1":
                        DisplayAllCustomers();
                        break;
                    case "2":
                        SearchCustomers();
                        break;
                    case "3":
                        AddCustomer();
                        break;
                    case "4":
                        back = true;
                        break;
                    default:
                        Console.WriteLine("Invalid option. Press any key to continue...");
                        Console.ReadKey();
                        break;
                }
            }
        }

        private void VehicleMenu()
        {
            bool back = false;

            while (!back)
            {
                Console.Clear();
                Console.WriteLine("===== Vehicle Management =====");
                Console.WriteLine("1. View All Vehicles");
                Console.WriteLine("2. View Vehicles by Customer");
                Console.WriteLine("3. View Vehicles Due for Service This Week");
                Console.WriteLine("4. Add New Vehicle");
                Console.WriteLine("5. Back to Main Menu");
                Console.Write("\nSelect an option: ");

                string input = Console.ReadLine();

                switch (input)
                {
                    case "1":
                        DisplayAllVehicles();
                        break;
                    case "2":
                        DisplayVehiclesByCustomer();
                        break;
                    case "3":
                        DisplayVehiclesDueForService();
                        break;
                    case "4":
                        AddVehicle();
                        break;
                    case "5":
                        back = true;
                        break;
                    default:
                        Console.WriteLine("Invalid option. Press any key to continue...");
                        Console.ReadKey();
                        break;
                }
            }
        }

        private void BookingMenu()
        {
            bool back = false;

            while (!back)
            {
                Console.Clear();
                Console.WriteLine("===== Workshop Booking Management =====");
                Console.WriteLine("1. View All Bookings");
                Console.WriteLine("2. View Bookings by Date");
                Console.WriteLine("3. Book a Workshop Slot");
                Console.WriteLine("4. Back to Main Menu");
                Console.Write("\nSelect an option: ");

                string input = Console.ReadLine();

                switch (input)
                {
                    case "1":
                        DisplayAllBookings();
                        break;
                    case "2":
                        DisplayBookingsByDate();
                        break;
                    case "3":
                        BookWorkshopSlot();
                        break;
                    case "4":
                        back = true;
                        break;
                    default:
                        Console.WriteLine("Invalid option. Press any key to continue...");
                        Console.ReadKey();
                        break;
                }
            }
        }

        #region Customer Methods

        private void DisplayAllCustomers()
        {
            Console.Clear();
            Console.WriteLine("===== All Customers =====");

            var customers = _customerService.GetAllCustomers().ToList();

            if (customers.Count == 0)
            {
                Console.WriteLine("No customers found.");
            }
            else
            {
                Console.WriteLine("{0,-5} {1,-20} {2,-25} {3,-15}", "ID", "Name", "Email", "Phone");
                Console.WriteLine(new string('-', 70));

                foreach (var customer in customers)
                {
                    Console.WriteLine("{0,-5} {1,-20} {2,-25} {3,-15}", 
                        customer.Id, 
                        customer.Name, 
                        customer.Email, 
                        customer.Phone);
                }
            }

            Console.WriteLine("\nPress any key to continue...");
            Console.ReadKey();
        }

        private void SearchCustomers()
        {
            Console.Clear();
            Console.WriteLine("===== Search Customers =====");
            Console.Write("Enter search term: ");
            string searchTerm = Console.ReadLine();

            var customers = _customerService.SearchCustomers(searchTerm).ToList();

            Console.WriteLine("\nSearch Results:");
            if (customers.Count == 0)
            {
                Console.WriteLine("No customers found matching your search.");
            }
            else
            {
                Console.WriteLine("{0,-5} {1,-20} {2,-25} {3,-15}", "ID", "Name", "Email", "Phone");
                Console.WriteLine(new string('-', 70));

                foreach (var customer in customers)
                {
                    Console.WriteLine("{0,-5} {1,-20} {2,-25} {3,-15}",
                        customer.Id,
                        customer.Name,
                        customer.Email,
                        customer.Phone);
                }
            }

            Console.WriteLine("\nPress any key to continue...");
            Console.ReadKey();
        }

        private void AddCustomer()
        {
            Console.Clear();
            Console.WriteLine("===== Add New Customer =====");

            Console.Write("Name: ");
            string name = Console.ReadLine();

            Console.Write("Email: ");
            string email = Console.ReadLine();

            Console.Write("Phone: ");
            string phone = Console.ReadLine();

            Console.Write("Address: ");
            string address = Console.ReadLine();

            var customerDto = new CustomerDto
            {
                Name = name,
                Email = email,
                Phone = phone,
                Address = address
            };

            _customerService.AddCustomer(customerDto);

            Console.WriteLine("\nCustomer added successfully. Press any key to continue...");
            Console.ReadKey();
        }

        #endregion

        #region Vehicle Methods

        private void DisplayAllVehicles()
        {
            Console.Clear();
            Console.WriteLine("===== All Vehicles =====");

            var vehicles = _vehicleService.GetAllVehicles().ToList();

            if (vehicles.Count == 0)
            {
                Console.WriteLine("No vehicles found.");
            }
            else
            {
                Console.WriteLine("{0,-5} {1,-10} {2,-10} {3,-6} {4,-12} {5,-15} {6,-20}",
                    "ID", "Make", "Model", "Year", "License", "Next Service", "Owner");
                Console.WriteLine(new string('-', 85));

                foreach (var vehicle in vehicles)
                {
                    Console.WriteLine("{0,-5} {1,-10} {2,-10} {3,-6} {4,-12} {5,-15} {6,-20}",
                        vehicle.Id,
                        vehicle.Make,
                        vehicle.Model,
                        vehicle.Year,
                        vehicle.LicensePlate,
                        vehicle.NextServiceDueDate.ToShortDateString(),
                        vehicle.CustomerName);
                }
            }

            Console.WriteLine("\nPress any key to continue...");
            Console.ReadKey();
        }

        private void DisplayVehiclesByCustomer()
        {
            Console.Clear();
            Console.WriteLine("===== View Vehicles by Customer =====");

            // Display all customers first
            var customers = _customerService.GetAllCustomers().ToList();

            if (customers.Count == 0)
            {
                Console.WriteLine("No customers found.");
                Console.WriteLine("\nPress any key to continue...");
                Console.ReadKey();
                return;
            }

            Console.WriteLine("{0,-5} {1,-20}", "ID", "Name");
            Console.WriteLine(new string('-', 30));

            foreach (var customer in customers)
            {
                Console.WriteLine("{0,-5} {1,-20}", customer.Id, customer.Name);
            }

            Console.Write("\nEnter customer ID: ");
            if (!int.TryParse(Console.ReadLine(), out int customerId))
            {
                Console.WriteLine("Invalid ID. Press any key to continue...");
                Console.ReadKey();
                return;
            }

            var vehicles = _vehicleService.GetVehiclesByCustomerId(customerId).ToList();

            Console.WriteLine($"\nVehicles for {customers.FirstOrDefault(c => c.Id == customerId)?.Name}:");

            if (vehicles.Count == 0)
            {
                Console.WriteLine("No vehicles found for this customer.");
            }
            else
            {
                Console.WriteLine("{0,-5} {1,-10} {2,-10} {3,-6} {4,-12} {5,-15}",
                    "ID", "Make", "Model", "Year", "License", "Next Service");
                Console.WriteLine(new string('-', 65));

                foreach (var vehicle in vehicles)
                {
                    Console.WriteLine("{0,-5} {1,-10} {2,-10} {3,-6} {4,-12} {5,-15}",
                        vehicle.Id,
                        vehicle.Make,
                        vehicle.Model,
                        vehicle.Year,
                        vehicle.LicensePlate,
                        vehicle.NextServiceDueDate.ToShortDateString());
                }
            }

            Console.WriteLine("\nPress any key to continue...");
            Console.ReadKey();
        }

        private void DisplayVehiclesDueForService()
        {
            Console.Clear();
            Console.WriteLine("===== Vehicles Due for Service This Week =====");

            DateTime today = DateTime.Now.Date;
            DateTime oneWeekLater = today.AddDays(7);

            var vehicles = _vehicleService.GetVehiclesDueForService(today, oneWeekLater).ToList();

            if (vehicles.Count == 0)
            {
                Console.WriteLine("No vehicles due for service in the coming week.");
            }
            else
            {
                // Sort by service due date (bonus feature)
                vehicles = vehicles.OrderBy(v => v.NextServiceDueDate).ToList();

                Console.WriteLine("{0,-5} {1,-10} {2,-10} {3,-12} {4,-15} {5,-20}",
                    "ID", "Make", "Model", "License", "Due Date", "Owner");
                Console.WriteLine(new string('-', 80));

                foreach (var vehicle in vehicles)
                {
                    Console.WriteLine("{0,-5} {1,-10} {2,-10} {3,-12} {4,-15} {5,-20}",
                        vehicle.Id,
                        vehicle.Make,
                        vehicle.Model,
                        vehicle.LicensePlate,
                        vehicle.NextServiceDueDate.ToShortDateString(),
                        vehicle.CustomerName);
                }
            }

            Console.WriteLine("\nPress any key to continue...");
            Console.ReadKey();
        }

        private void AddVehicle()
        {
            Console.Clear();
            Console.WriteLine("===== Add New Vehicle =====");

            // Display all customers first
            var customers = _customerService.GetAllCustomers().ToList();

            if (customers.Count == 0)
            {
                Console.WriteLine("No customers found. Please add a customer first.");
                Console.WriteLine("\nPress any key to continue...");
                Console.ReadKey();
                return;
            }

            Console.WriteLine("Select a customer:");
            Console.WriteLine("{0,-5} {1,-20}", "ID", "Name");
            Console.WriteLine(new string('-', 30));

            foreach (var customer in customers)
            {
                Console.WriteLine("{0,-5} {1,-20}", customer.Id, customer.Name);
            }

            Console.Write("\nEnter customer ID: ");
            if (!int.TryParse(Console.ReadLine(), out int customerId) || !customers.Any(c => c.Id == customerId))
            {
                Console.WriteLine("Invalid customer ID. Press any key to continue...");
                Console.ReadKey();
                return;
            }

            Console.Write("Make: ");
            string make = Console.ReadLine();

            Console.Write("Model: ");
            string model = Console.ReadLine();

            Console.Write("Year: ");
            if (!int.TryParse(Console.ReadLine(), out int year))
            {
                Console.WriteLine("Invalid year. Press any key to continue...");
                Console.ReadKey();
                return;
            }

            Console.Write("License Plate: ");
            string licensePlate = Console.ReadLine();

            Console.Write("Last Service Date (MM/DD/YYYY): ");
            if (!DateTime.TryParse(Console.ReadLine(), out DateTime lastServiceDate))
            {
                Console.WriteLine("Invalid date format. Press any key to continue...");
                Console.ReadKey();
                return;
            }

            Console.Write("Next Service Due Date (MM/DD/YYYY): ");
            if (!DateTime.TryParse(Console.ReadLine(), out DateTime nextServiceDueDate))
            {
                Console.WriteLine("Invalid date format. Press any key to continue...");
                Console.ReadKey();
                return;
            }

            var vehicleDto = new VehicleDto
            {
                Make = make,
                Model = model,
                Year = year,
                LicensePlate = licensePlate,
                LastServiceDate = lastServiceDate,
                NextServiceDueDate = nextServiceDueDate,
                CustomerId = customerId
            };

            _vehicleService.AddVehicle(vehicleDto);

            Console.WriteLine("\nVehicle added successfully. Press any key to continue...");
            Console.ReadKey();
        }

        #endregion

        #region Booking Methods

        private void DisplayAllBookings()
        {
            Console.Clear();
            Console.WriteLine("===== All Workshop Bookings =====");

            var bookings = _bookingService.GetAllBookings().ToList();

            if (bookings.Count == 0)
            {
                Console.WriteLine("No bookings found.");
            }
            else
            {
                Console.WriteLine("{0,-5} {1,-12} {2,-5} {3,-15} {4,-15} {5,-20}",
                    "ID", "Date", "Slot", "Vehicle", "License", "Customer");
                Console.WriteLine(new string('-', 80));

                foreach (var booking in bookings)
                {
                    Console.WriteLine("{0,-5} {1,-12} {2,-5} {3,-15} {4,-15} {5,-20}",
                        booking.Id,
                        booking.BookingDate.ToShortDateString(),
                        booking.SlotNumber,
                        $"{booking.VehicleMake} {booking.VehicleModel}",
                        booking.LicensePlate,
                        booking.CustomerName);
                }
            }

            Console.WriteLine("\nPress any key to continue...");
            Console.ReadKey();
        }

        private void DisplayBookingsByDate()
        {
            Console.Clear();
            Console.WriteLine("===== View Bookings by Date =====");

            Console.Write("Enter date (MM/DD/YYYY): ");
            if (!DateTime.TryParse(Console.ReadLine(), out DateTime date))
            {
                Console.WriteLine("Invalid date format. Press any key to continue...");
                Console.ReadKey();
                return;
            }

            var bookings = _bookingService.GetBookingsByDate(date).ToList();

            Console.WriteLine($"\nBookings for {date.ToShortDateString()}:");

            if (bookings.Count == 0)
            {
                Console.WriteLine("No bookings found for this date.");
                Console.WriteLine($"Available slots: {_bookingService.GetAvailableSlotsCount(date)} out of 4");
            }
            else
            {
                Console.WriteLine("{0,-5} {1,-5} {2,-15} {3,-15} {4,-20} {5,-30}",
                    "ID", "Slot", "Vehicle", "License", "Customer", "Description");
                Console.WriteLine(new string('-', 95));

                foreach (var booking in bookings)
                {
                    Console.WriteLine("{0,-5} {1,-5} {2,-15} {3,-15} {4,-20} {5,-30}",
                        booking.Id,
                        booking.SlotNumber,
                        $"{booking.VehicleMake} {booking.VehicleModel}",
                        booking.LicensePlate,
                        booking.CustomerName,
                        booking.Description);
                }

                Console.WriteLine($"\nAvailable slots: {_bookingService.GetAvailableSlotsCount(date)} out of 4");
            }

            Console.WriteLine("\nPress any key to continue...");
            Console.ReadKey();
        }

        private void BookWorkshopSlot()
        {
            Console.Clear();
            Console.WriteLine("===== Book a Workshop Slot =====");

            // Display all vehicles first
            var vehicles = _vehicleService.GetAllVehicles().ToList();

            if (vehicles.Count == 0)
            {
                Console.WriteLine("No vehicles found. Please add a vehicle first.");
                Console.WriteLine("\nPress any key to continue...");
                Console.ReadKey();
                return;
            }

            Console.WriteLine("Select a vehicle:");
            Console.WriteLine("{0,-5} {1,-10} {2,-10} {3,-12} {4,-20}",
                "ID", "Make", "Model", "License", "Owner");
            Console.WriteLine(new string('-', 65));

            foreach (var vehicle in vehicles)
            {
                Console.WriteLine("{0,-5} {1,-10} {2,-10} {3,-12} {4,-20}",
                    vehicle.Id,
                    vehicle.Make,
                    vehicle.Model,
                    vehicle.LicensePlate,
                    vehicle.CustomerName);
            }

            Console.Write("\nEnter vehicle ID: ");
            if (!int.TryParse(Console.ReadLine(), out int vehicleId) || !vehicles.Any(v => v.Id == vehicleId))
            {
                Console.WriteLine("Invalid vehicle ID. Press any key to continue...");
                Console.ReadKey();
                return;
            }

            Console.Write("Enter booking date (MM/DD/YYYY): ");
            if (!DateTime.TryParse(Console.ReadLine(), out DateTime bookingDate))
            {
                Console.WriteLine("Invalid date format. Press any key to continue...");
                Console.ReadKey();
                return;
            }

            // Check available slots
            int availableSlots = _bookingService.GetAvailableSlotsCount(bookingDate);
            if (availableSlots == 0)
            {
                Console.WriteLine("No slots available for this date. Please choose another date.");
                Console.WriteLine("\nPress any key to continue...");
                Console.ReadKey();
                return;
            }

            Console.WriteLine($"\nAvailable slots for {bookingDate.ToShortDateString()}: {availableSlots} out of 4");
            Console.WriteLine("Available slot numbers:");

            for (int i = 1; i <= 4; i++)
            {
                if (_bookingService.IsSlotAvailable(bookingDate, i))
                {
                    Console.Write($"{i} ");
                }
            }

            Console.Write("\n\nEnter slot number: ");
            if (!int.TryParse(Console.ReadLine(), out int slotNumber) || 
                slotNumber < 1 || slotNumber > 4 || 
                !_bookingService.IsSlotAvailable(bookingDate, slotNumber))
            {
                Console.WriteLine("Invalid or unavailable slot number. Press any key to continue...");
                Console.ReadKey();
                return;
            }

            Console.Write("Enter service description: ");
            string description = Console.ReadLine();

            var bookingDto = new WorkshopBookingDto
            {
                BookingDate = bookingDate,
                SlotNumber = slotNumber,
                Description = description,
                VehicleId = vehicleId
            };

            _bookingService.AddBooking(bookingDto);

            Console.WriteLine("\nBooking added successfully. Press any key to continue...");
            Console.ReadKey();
        }

        #endregion
    }
}