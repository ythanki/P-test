using System.Collections.Generic;
using AutomotiveWorkshop.Application.DTOs;
using AutomotiveWorkshop.Domain.Entities;

namespace AutomotiveWorkshop.Application.Interfaces
{
    public interface ICustomerService
    {
        IEnumerable<CustomerDto> GetAllCustomers();
        CustomerDto GetCustomerById(int id);
        CustomerDto GetCustomerWithVehicles(int id);
        IEnumerable<CustomerDto> SearchCustomers(string searchTerm);
        Customer AddCustomer(CustomerDto customerDto);
        void UpdateCustomer(CustomerDto customerDto);
        void DeleteCustomer(int id);
    }
}