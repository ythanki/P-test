using System.Collections.Generic;
using AutomotiveWorkshop.Domain.Entities;

namespace AutomotiveWorkshop.Domain.Interfaces
{
    public interface ICustomerRepository
    {
        IEnumerable<Customer> GetAll();
        Customer GetById(int id);
        Customer GetByIdWithVehicles(int id);
        IEnumerable<Customer> Search(string searchTerm);
        void Add(Customer customer);
        void Update(Customer customer);
        void Delete(int id);
    }
}