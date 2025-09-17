/**
 * Controller for handling customer-related operations
 */
class CustomerController {
    /**
     * Initialize the customer controller
     * @param {CustomerView} view - The customer view instance
     */
    constructor(view) {
        this.view = view;
        this.customers = [];
        this.initEventListeners();
    }

    /**
     * Initialize event listeners
     */
    initEventListeners() {
        // Add customer button
        document.getElementById('add-customer-btn').addEventListener('click', () => {
            this.view.showCustomerForm();
        });

        // Customer search
        document.getElementById('customer-search-btn').addEventListener('click', () => {
            this.searchCustomers();
        });

        document.getElementById('customer-search').addEventListener('keyup', (e) => {
            if (e.key === 'Enter') {
                this.searchCustomers();
            }
        });

        // Form submission
        document.addEventListener('submit', (e) => {
            if (e.target.id === 'customer-form') {
                e.preventDefault();
                this.saveCustomer();
            }
        });

        // Cancel button
        document.addEventListener('click', (e) => {
            if (e.target.id === 'cancel-customer-btn') {
                this.view.hideModal();
            }
        });

        // Table actions (using event delegation)
        document.getElementById('customers-table-body').addEventListener('click', (e) => {
            const target = e.target;
            const row = target.closest('tr');
            if (!row) return;
            
            const customerId = parseInt(row.dataset.id);
            
            if (target.classList.contains('edit-btn')) {
                this.editCustomer(customerId);
            } else if (target.classList.contains('delete-btn')) {
                this.deleteCustomer(customerId);
            } else if (target.classList.contains('view-vehicles-btn')) {
                this.viewCustomerVehicles(customerId);
            }
        });
    }

    /**
     * Load all customers
     */
    async loadCustomers() {
        try {
            this.view.showLoading();
            this.customers = await Customer.getAll();
            this.view.renderCustomers(this.customers);
            this.view.hideLoading();
        } catch (error) {
            this.view.showError('Failed to load customers', error);
            this.view.hideLoading();
        }
    }

    /**
     * Search customers
     */
    async searchCustomers() {
        const query = document.getElementById('customer-search').value.trim();
        
        try {
            this.view.showLoading();
            
            if (query === '') {
                // If search is empty, load all customers
                this.customers = await Customer.getAll();
            } else {
                // Otherwise, search for customers
                this.customers = await Customer.search(query);
            }
            
            this.view.renderCustomers(this.customers);
            this.view.hideLoading();
        } catch (error) {
            this.view.showError('Failed to search customers', error);
            this.view.hideLoading();
        }
    }

    /**
     * Save a customer (create or update)
     */
    async saveCustomer() {
        try {
            const form = document.getElementById('customer-form');
            const customer = Customer.fromForm(form);
            
            this.view.showLoading();
            await customer.save();
            
            // Refresh the customer list
            await this.loadCustomers();
            
            this.view.hideModal();
            this.view.showSuccess(customer.id === 0 ? 'Customer created successfully' : 'Customer updated successfully');
        } catch (error) {
            this.view.showError('Failed to save customer', error);
            this.view.hideLoading();
        }
    }

    /**
     * Edit a customer
     * @param {number} customerId - The customer ID
     */
    async editCustomer(customerId) {
        try {
            this.view.showLoading();
            const customer = await Customer.getById(customerId);
            this.view.showCustomerForm(customer);
            this.view.hideLoading();
        } catch (error) {
            this.view.showError('Failed to load customer for editing', error);
            this.view.hideLoading();
        }
    }

    /**
     * Delete a customer
     * @param {number} customerId - The customer ID
     */
    async deleteCustomer(customerId) {
        if (!confirm('Are you sure you want to delete this customer?')) {
            return;
        }
        
        try {
            this.view.showLoading();
            const customer = await Customer.getById(customerId);
            await customer.delete();
            
            // Refresh the customer list
            await this.loadCustomers();
            
            this.view.showSuccess('Customer deleted successfully');
        } catch (error) {
            this.view.showError('Failed to delete customer', error);
            this.view.hideLoading();
        }
    }

    /**
     * View a customer's vehicles
     * @param {number} customerId - The customer ID
     */
    async viewCustomerVehicles(customerId) {
        try {
            // This would typically switch to the vehicles tab and filter by customer
            // For now, we'll just show an alert
            const customer = this.customers.find(c => c.id === customerId);
            if (customer) {
                alert(`Viewing vehicles for ${customer.name}. This would typically switch to the vehicles tab.`);
                
                // In a real implementation, we would do something like:
                // app.showVehiclesTab();
                // app.vehicleController.filterByCustomer(customerId);
            }
        } catch (error) {
            this.view.showError('Failed to view customer vehicles', error);
        }
    }
}