using System.Collections.Generic;
using System.Linq;
using AutomotiveWorkshop.Application.DTOs;
using AutomotiveWorkshop.Application.Interfaces;
using AutomotiveWorkshop.Domain.Entities;
using AutomotiveWorkshop.Domain.Interfaces;

namespace AutomotiveWorkshop.Application.Services
{
    public class CustomerService : ICustomerService
    {
        private readonly ICustomerRepository _customerRepository;

        public CustomerService(ICustomerRepository customerRepository)
        {
            _customerRepository = customerRepository;
        }

        public IEnumerable<CustomerDto> GetAllCustomers()
        {
            var customers = _customerRepository.GetAll();
            return customers.Select(MapToDto);
        }

        public CustomerDto GetCustomerById(int id)
        {
            var customer = _customerRepository.GetById(id);
            return customer != null ? MapToDto(customer) : null;
        }

        public CustomerDto GetCustomerWithVehicles(int id)
        {
            var customer = _customerRepository.GetByIdWithVehicles(id);
            return customer != null ? MapToDto(customer) : null;
        }

        public IEnumerable<CustomerDto> SearchCustomers(string searchTerm)
        {
            var customers = _customerRepository.Search(searchTerm);
            return customers.Select(MapToDto);
        }

        public Customer AddCustomer(CustomerDto customerDto)
        {
            var customer = MapToEntity(customerDto);
            _customerRepository.Add(customer);
            return customer;
        }

        public void UpdateCustomer(CustomerDto customerDto)
        {
            var customer = MapToEntity(customerDto);
            _customerRepository.Update(customer);
        }

        public void DeleteCustomer(int id)
        {
            _customerRepository.Delete(id);
        }

        private static CustomerDto MapToDto(Customer customer)
        {
            return new CustomerDto
            {
                Id = customer.Id,
                Name = customer.Name,
                Email = customer.Email,
                Phone = customer.Phone,
                Address = customer.Address
            };
        }

        private static Customer MapToEntity(CustomerDto customerDto)
        {
            return new Customer
            {
                Id = customerDto.Id,
                Name = customerDto.Name,
                Email = customerDto.Email,
                Phone = customerDto.Phone,
                Address = customerDto.Address
            };
        }
    }
}