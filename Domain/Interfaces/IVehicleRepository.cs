using System;
using System.Collections.Generic;
using AutomotiveWorkshop.Domain.Entities;

namespace AutomotiveWorkshop.Domain.Interfaces
{
    public interface IVehicleRepository
    {
        IEnumerable<Vehicle> GetAll();
        Vehicle GetById(int id);
        IEnumerable<Vehicle> GetByCustomerId(int customerId);
        IEnumerable<Vehicle> GetVehiclesDueForService(DateTime startDate, DateTime endDate);
        void Add(Vehicle vehicle);
        void Update(Vehicle vehicle);
        void Delete(int id);
    }
}