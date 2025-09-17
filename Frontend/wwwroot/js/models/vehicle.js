/**
 * Vehicle Model Class
 */
class Vehicle {
    /**
     * Create a new Vehicle instance
     * @param {Object} data - Vehicle data
     */
    constructor(data = {}) {
        this.id = data.id || 0;
        this.make = data.make || '';
        this.model = data.model || '';
        this.year = data.year || new Date().getFullYear();
        this.licensePlate = data.licensePlate || '';
        this.lastServiceDate = data.lastServiceDate || null;
        this.nextServiceDueDate = data.nextServiceDueDate || null;
        this.customerId = data.customerId || 0;
        this.customerName = data.customerName || '';
    }

    /**
     * Get all vehicles from the API
     * @returns {Promise<Vehicle[]>} Array of Vehicle instances
     */
    static async getAll() {
        try {
            const data = await ApiService.get(Config.ENDPOINTS.VEHICLES);
            return data.map(vehicle => new Vehicle(vehicle));
        } catch (error) {
            console.error('Failed to fetch vehicles:', error);
            throw error;
        }
    }

    /**
     * Get a vehicle by ID
     * @param {number} id - Vehicle ID
     * @returns {Promise<Vehicle>} Vehicle instance
     */
    static async getById(id) {
        try {
            const data = await ApiService.get(`${Config.ENDPOINTS.VEHICLES}/${id}`);
            return new Vehicle(data);
        } catch (error) {
            console.error(`Failed to fetch vehicle with ID ${id}:`, error);
            throw error;
        }
    }

    /**
     * Get vehicles by customer ID
     * @param {number} customerId - Customer ID
     * @returns {Promise<Vehicle[]>} Array of Vehicle instances
     */
    static async getByCustomerId(customerId) {
        try {
            const data = await ApiService.get(`${Config.ENDPOINTS.VEHICLES}/customer/${customerId}`);
            return data.map(vehicle => new Vehicle(vehicle));
        } catch (error) {
            console.error(`Failed to fetch vehicles for customer ID ${customerId}:`, error);
            throw error;
        }
    }

    /**
     * Get vehicles due for service
     * @returns {Promise<Vehicle[]>} Array of Vehicle instances
     */
    static async getDueForService() {
        try {
            const data = await ApiService.get(`${Config.ENDPOINTS.VEHICLES}/due-service`);
            return data.map(vehicle => new Vehicle(vehicle));
        } catch (error) {
            console.error('Failed to fetch vehicles due for service:', error);
            throw error;
        }
    }

    /**
     * Save the vehicle (create or update)
     * @returns {Promise<Vehicle>} Saved Vehicle instance
     */
    async save() {
        try {
            let data;
            
            if (this.id === 0) {
                // Create new vehicle
                data = await ApiService.post(Config.ENDPOINTS.VEHICLES, this);
            } else {
                // Update existing vehicle
                data = await ApiService.put(`${Config.ENDPOINTS.VEHICLES}/${this.id}`, this);
                if (data.success) {
                    return this; // Return current instance if API returns success without data
                }
            }
            
            // Update this instance with returned data
            Object.assign(this, data);
            return this;
        } catch (error) {
            console.error('Failed to save vehicle:', error);
            throw error;
        }
    }

    /**
     * Delete the vehicle
     * @returns {Promise<boolean>} Success status
     */
    async delete() {
        if (this.id === 0) {
            throw new Error('Cannot delete a vehicle that has not been saved');
        }
        
        try {
            await ApiService.delete(`${Config.ENDPOINTS.VEHICLES}/${this.id}`);
            return true;
        } catch (error) {
            console.error(`Failed to delete vehicle with ID ${this.id}:`, error);
            throw error;
        }
    }

    /**
     * Create a new Vehicle instance from form data
     * @param {HTMLFormElement} form - The vehicle form
     * @returns {Vehicle} New Vehicle instance
     */
    static fromForm(form) {
        const id = form.querySelector('#vehicle-id').value;
        const make = form.querySelector('#vehicle-make').value;
        const model = form.querySelector('#vehicle-model').value;
        const year = form.querySelector('#vehicle-year').value;
        const licensePlate = form.querySelector('#vehicle-license').value;
        const lastServiceDate = form.querySelector('#vehicle-last-service').value;
        const nextServiceDueDate = form.querySelector('#vehicle-next-service').value;
        const customerSelect = form.querySelector('#vehicle-customer');
        const customerId = customerSelect.value;
        const customerName = customerSelect.options[customerSelect.selectedIndex].text;
        
        return new Vehicle({
            id: id ? parseInt(id) : 0,
            make,
            model,
            year: parseInt(year),
            licensePlate,
            lastServiceDate: lastServiceDate || null,
            nextServiceDueDate: nextServiceDueDate || null,
            customerId: parseInt(customerId),
            customerName: customerId ? customerName : ''
        });
    }

    /**
     * Get formatted display name
     * @returns {string} Formatted vehicle name
     */
    getDisplayName() {
        return `${this.make} ${this.model} (${this.licensePlate})`;
    }
}