/**
 * Customer Model Class
 */
class Customer {
    /**
     * Create a new Customer instance
     * @param {Object} data - Customer data
     */
    constructor(data = {}) {
        this.id = data.id || 0;
        this.name = data.name || '';
        this.email = data.email || '';
        this.phone = data.phone || '';
        this.address = data.address || '';
    }

    /**
     * Get all customers from the API
     * @returns {Promise<Customer[]>} Array of Customer instances
     */
    static async getAll() {
        try {
            const data = await ApiService.get(Config.ENDPOINTS.CUSTOMERS);
            return data.map(customer => new Customer(customer));
        } catch (error) {
            console.error('Failed to fetch customers:', error);
            throw error;
        }
    }

    /**
     * Get a customer by ID
     * @param {number} id - Customer ID
     * @returns {Promise<Customer>} Customer instance
     */
    static async getById(id) {
        try {
            const data = await ApiService.get(`${Config.ENDPOINTS.CUSTOMERS}/${id}`);
            return new Customer(data);
        } catch (error) {
            console.error(`Failed to fetch customer with ID ${id}:`, error);
            throw error;
        }
    }

    /**
     * Get a customer with their vehicles
     * @param {number} id - Customer ID
     * @returns {Promise<Object>} Customer with vehicles
     */
    static async getWithVehicles(id) {
        try {
            return await ApiService.get(`${Config.ENDPOINTS.CUSTOMERS}/${id}/vehicles`);
        } catch (error) {
            console.error(`Failed to fetch customer with vehicles for ID ${id}:`, error);
            throw error;
        }
    }

    /**
     * Search for customers
     * @param {string} query - Search query
     * @returns {Promise<Customer[]>} Array of matching Customer instances
     */
    static async search(query) {
        try {
            const data = await ApiService.get(`${Config.ENDPOINTS.CUSTOMERS}/search`, { query });
            return data.map(customer => new Customer(customer));
        } catch (error) {
            console.error(`Failed to search customers with query "${query}":`, error);
            throw error;
        }
    }

    /**
     * Save the customer (create or update)
     * @returns {Promise<Customer>} Saved Customer instance
     */
    async save() {
        try {
            let data;
            
            if (this.id === 0) {
                // Create new customer
                data = await ApiService.post(Config.ENDPOINTS.CUSTOMERS, this);
            } else {
                // Update existing customer
                data = await ApiService.put(`${Config.ENDPOINTS.CUSTOMERS}/${this.id}`, this);
                if (data.success) {
                    return this; // Return current instance if API returns success without data
                }
            }
            
            // Update this instance with returned data
            Object.assign(this, data);
            return this;
        } catch (error) {
            console.error('Failed to save customer:', error);
            throw error;
        }
    }

    /**
     * Delete the customer
     * @returns {Promise<boolean>} Success status
     */
    async delete() {
        if (this.id === 0) {
            throw new Error('Cannot delete a customer that has not been saved');
        }
        
        try {
            await ApiService.delete(`${Config.ENDPOINTS.CUSTOMERS}/${this.id}`);
            return true;
        } catch (error) {
            console.error(`Failed to delete customer with ID ${this.id}:`, error);
            throw error;
        }
    }

    /**
     * Create a new Customer instance from form data
     * @param {HTMLFormElement} form - The customer form
     * @returns {Customer} New Customer instance
     */
    static fromForm(form) {
        const id = form.querySelector('#customer-id').value;
        const name = form.querySelector('#customer-name').value;
        const email = form.querySelector('#customer-email').value;
        const phone = form.querySelector('#customer-phone').value;
        const address = form.querySelector('#customer-address').value;
        
        return new Customer({
            id: id ? parseInt(id) : 0,
            name,
            email,
            phone,
            address
        });
    }
}