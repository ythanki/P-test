using System;
using System.Collections.Generic;
using System.Linq;
using AutomotiveWorkshop.Application.DTOs;
using AutomotiveWorkshop.Application.Interfaces;
using AutomotiveWorkshop.Domain.Entities;
using AutomotiveWorkshop.Domain.Interfaces;

namespace AutomotiveWorkshop.Application.Services
{
    public class VehicleService : IVehicleService
    {
        private readonly IVehicleRepository _vehicleRepository;
        private readonly ICustomerRepository _customerRepository;

        public VehicleService(IVehicleRepository vehicleRepository, ICustomerRepository customerRepository)
        {
            _vehicleRepository = vehicleRepository;
            _customerRepository = customerRepository;
        }

        public IEnumerable<VehicleDto> GetAllVehicles()
        {
            var vehicles = _vehicleRepository.GetAll();
            return vehicles.Select(MapToDto);
        }

        public VehicleDto GetVehicleById(int id)
        {
            var vehicle = _vehicleRepository.GetById(id);
            return vehicle != null ? MapToDto(vehicle) : null;
        }

        public IEnumerable<VehicleDto> GetVehiclesByCustomerId(int customerId)
        {
            var vehicles = _vehicleRepository.GetByCustomerId(customerId);
            return vehicles.Select(MapToDto);
        }

        public IEnumerable<VehicleDto> GetVehiclesDueForService(DateTime startDate, DateTime endDate)
        {
            var vehicles = _vehicleRepository.GetVehiclesDueForService(startDate, endDate);
            return vehicles.Select(MapToDto);
        }

        public Vehicle AddVehicle(VehicleDto vehicleDto)
        {
            var vehicle = MapToEntity(vehicleDto);
            _vehicleRepository.Add(vehicle);
            return vehicle;
        }

        public void UpdateVehicle(VehicleDto vehicleDto)
        {
            var vehicle = MapToEntity(vehicleDto);
            _vehicleRepository.Update(vehicle);
        }

        public void DeleteVehicle(int id)
        {
            _vehicleRepository.Delete(id);
        }

        private VehicleDto MapToDto(Vehicle vehicle)
        {
            var customer = _customerRepository.GetById(vehicle.CustomerId);
            
            return new VehicleDto
            {
                Id = vehicle.Id,
                Make = vehicle.Make,
                Model = vehicle.Model,
                Year = vehicle.Year,
                LicensePlate = vehicle.LicensePlate,
                LastServiceDate = vehicle.LastServiceDate,
                NextServiceDueDate = vehicle.NextServiceDueDate,
                CustomerId = vehicle.CustomerId,
                CustomerName = customer?.Name
            };
        }

        private Vehicle MapToEntity(VehicleDto vehicleDto)
        {
            return new Vehicle
            {
                Id = vehicleDto.Id,
                Make = vehicleDto.Make,
                Model = vehicleDto.Model,
                Year = vehicleDto.Year,
                LicensePlate = vehicleDto.LicensePlate,
                LastServiceDate = vehicleDto.LastServiceDate,
                NextServiceDueDate = vehicleDto.NextServiceDueDate,
                CustomerId = vehicleDto.CustomerId
            };
        }       
    }
}