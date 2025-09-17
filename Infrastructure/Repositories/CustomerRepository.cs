using System;
using System.Collections.Generic;
using System.Linq;
using AutomotiveWorkshop.Domain.Entities;
using AutomotiveWorkshop.Domain.Interfaces;
using AutomotiveWorkshop.Infrastructure.Data;

namespace AutomotiveWorkshop.Infrastructure.Repositories
{
    public class CustomerRepository : ICustomerRepository
    {
        public IEnumerable<Customer> GetAll()
        {
            return InMemoryData.Customers;
        }

        public Customer GetById(int id)
        {
            return InMemoryData.Customers.FirstOrDefault(c => c.Id == id);
        }

        public Customer GetByIdWithVehicles(int id)
        {
            var customer = GetById(id);
            if (customer != null)
            {
                customer.Vehicles = InMemoryData.Vehicles
                    .Where(v => v.CustomerId == id)
                    .ToList();
            }
            return customer;
        }

        public IEnumerable<Customer> Search(string searchTerm)
        {
            if (string.IsNullOrWhiteSpace(searchTerm))
                return GetAll();

            return InMemoryData.Customers
                .Where(c => c.Name.Contains(searchTerm, StringComparison.OrdinalIgnoreCase) ||
                           c.Email.Contains(searchTerm, StringComparison.OrdinalIgnoreCase) ||
                           c.Phone.Contains(searchTerm, StringComparison.OrdinalIgnoreCase))
                .ToList();
        }

        public void Add(Customer customer)
        {
            if (customer == null)
                throw new ArgumentNullException(nameof(customer));

            // Generate new ID
            var maxId = InMemoryData.Customers.Count > 0 ? InMemoryData.Customers.Max(c => c.Id) : 0;
            customer.Id = maxId + 1;

            InMemoryData.Customers.Add(customer);
        }

        public void Update(Customer customer)
        {
            if (customer == null)
                throw new ArgumentNullException(nameof(customer));

            var existingCustomer = GetById(customer.Id);
            if (existingCustomer == null)
                throw new InvalidOperationException($"Customer with ID {customer.Id} not found.");

            // Update properties
            var index = InMemoryData.Customers.IndexOf(existingCustomer);
            InMemoryData.Customers[index] = customer;
        }

        public void Delete(int id)
        {
            var customer = GetById(id);
            if (customer != null)
            {
                InMemoryData.Customers.Remove(customer);
            }
        }
    }
}