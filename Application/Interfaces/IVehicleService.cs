using System;
using System.Collections.Generic;
using AutomotiveWorkshop.Application.DTOs;
using AutomotiveWorkshop.Domain.Entities;

namespace AutomotiveWorkshop.Application.Interfaces
{
    public interface IVehicleService
    {
        IEnumerable<VehicleDto> GetAllVehicles();
        VehicleDto GetVehicleById(int id);
        IEnumerable<VehicleDto> GetVehiclesByCustomerId(int customerId);
        IEnumerable<VehicleDto> GetVehiclesDueForService(DateTime startDate, DateTime endDate);
        Vehicle AddVehicle(VehicleDto vehicleDto);
        void UpdateVehicle(VehicleDto vehicleDto);
        void DeleteVehicle(int id);
    }
}