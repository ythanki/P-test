using System;
using System.Collections.Generic;
using System.Linq;
using AutomotiveWorkshop.Domain.Entities;
using AutomotiveWorkshop.Domain.Interfaces;
using AutomotiveWorkshop.Infrastructure.Data;

namespace AutomotiveWorkshop.Infrastructure.Repositories
{
    public class VehicleRepository : IVehicleRepository
    {
        public IEnumerable<Vehicle> GetAll()
        {
            return InMemoryData.Vehicles;
        }

        public Vehicle GetById(int id)
        {
            return InMemoryData.Vehicles.FirstOrDefault(v => v.Id == id);
        }

        public IEnumerable<Vehicle> GetByCustomerId(int customerId)
        {
            return InMemoryData.Vehicles.Where(v => v.CustomerId == customerId).ToList();
        }

        public IEnumerable<Vehicle> GetVehiclesDueForService(DateTime startDate, DateTime endDate)
        {
            return InMemoryData.Vehicles
                .Where(v => v.NextServiceDueDate >= startDate && v.NextServiceDueDate <= endDate)
                .ToList();
        }

        public void Add(Vehicle vehicle)
        {
            if (vehicle == null)
                throw new ArgumentNullException(nameof(vehicle));

            // Generate new ID
            var maxId = InMemoryData.Vehicles.Count > 0 ? InMemoryData.Vehicles.Max(v => v.Id) : 0;
            vehicle.Id = maxId + 1;

            InMemoryData.Vehicles.Add(vehicle);
        }

        public void Update(Vehicle vehicle)
        {
            if (vehicle == null)
                throw new ArgumentNullException(nameof(vehicle));

            var existingVehicle = GetById(vehicle.Id);
            if (existingVehicle == null)
                throw new InvalidOperationException($"Vehicle with ID {vehicle.Id} not found.");

            // Update properties
            var index = InMemoryData.Vehicles.IndexOf(existingVehicle);
            InMemoryData.Vehicles[index] = vehicle;
        }

        public void Delete(int id)
        {
            var vehicle = GetById(id);
            if (vehicle != null)
            {
                InMemoryData.Vehicles.Remove(vehicle);
            }
        }
    }
}