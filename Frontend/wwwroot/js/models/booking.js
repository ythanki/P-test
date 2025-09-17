/**
 * Workshop Booking Model Class
 */
class WorkshopBooking {
    /**
     * Create a new WorkshopBooking instance
     * @param {Object} data - Booking data
     */
    constructor(data = {}) {
        this.id = data.id || 0;
        this.bookingDate = data.bookingDate || new Date().toISOString().split('T')[0];
        this.slotNumber = data.slotNumber || 1;
        this.description = data.description || '';
        this.vehicleId = data.vehicleId || 0;
        this.vehicleMake = data.vehicleMake || '';
        this.vehicleModel = data.vehicleModel || '';
        this.licensePlate = data.licensePlate || '';
        this.customerId = data.customerId || 0;
        this.customerName = data.customerName || '';
    }

    /**
     * Get all bookings from the API
     * @returns {Promise<WorkshopBooking[]>} Array of WorkshopBooking instances
     */
    static async getAll() {
        try {
            const data = await ApiService.get(Config.ENDPOINTS.BOOKINGS);
            return data.map(booking => new WorkshopBooking(booking));
        } catch (error) {
            console.error('Failed to fetch bookings:', error);
            throw error;
        }
    }

    /**
     * Get a booking by ID
     * @param {number} id - Booking ID
     * @returns {Promise<WorkshopBooking>} WorkshopBooking instance
     */
    static async getById(id) {
        try {
            const data = await ApiService.get(`${Config.ENDPOINTS.BOOKINGS}/${id}`);
            return new WorkshopBooking(data);
        } catch (error) {
            console.error(`Failed to fetch booking with ID ${id}:`, error);
            throw error;
        }
    }

    /**
     * Get bookings by date
     * @param {string|Date} date - Booking date
     * @returns {Promise<WorkshopBooking[]>} Array of WorkshopBooking instances
     */
    static async getByDate(date) {
        try {
            // Format date as ISO string if it's a Date object
            const formattedDate = date instanceof Date 
                ? date.toISOString().split('T')[0] 
                : date;
                
            const data = await ApiService.get(`${Config.ENDPOINTS.BOOKINGS}/date/${formattedDate}`);
            return data.map(booking => new WorkshopBooking(booking));
        } catch (error) {
            console.error(`Failed to fetch bookings for date ${date}:`, error);
            throw error;
        }
    }

    /**
     * Get bookings by vehicle ID
     * @param {number} vehicleId - Vehicle ID
     * @returns {Promise<WorkshopBooking[]>} Array of WorkshopBooking instances
     */
    static async getByVehicleId(vehicleId) {
        try {
            const data = await ApiService.get(`${Config.ENDPOINTS.BOOKINGS}/vehicle/${vehicleId}`);
            return data.map(booking => new WorkshopBooking(booking));
        } catch (error) {
            console.error(`Failed to fetch bookings for vehicle ID ${vehicleId}:`, error);
            throw error;
        }
    }

    /**
     * Check if a slot is available on a specific date
     * @param {string|Date} date - The date to check
     * @param {number} slotNumber - The slot number to check
     * @returns {Promise<boolean>} True if the slot is available
     */
    static async isSlotAvailable(date, slotNumber) {
        try {
            // Format date as ISO string if it's a Date object
            const formattedDate = date instanceof Date 
                ? date.toISOString().split('T')[0] 
                : date;
                
            return await ApiService.get(Config.ENDPOINTS.CHECK_SLOT, {
                date: formattedDate,
                slotNumber
            });
        } catch (error) {
            console.error(`Failed to check slot availability for date ${date} and slot ${slotNumber}:`, error);
            throw error;
        }
    }

    /**
     * Get available slots for a specific date
     * @param {string|Date} date - The date to check
     * @returns {Promise<number[]>} Array of available slot numbers
     */
    static async getAvailableSlots(date) {
        try {
            // Format date as ISO string if it's a Date object
            const formattedDate = date instanceof Date 
                ? date.toISOString().split('T')[0] 
                : date;
                
            return await ApiService.get(Config.ENDPOINTS.AVAILABLE_SLOTS, {
                date: formattedDate
            });
        } catch (error) {
            console.error(`Failed to get available slots for date ${date}:`, error);
            throw error;
        }
    }

    /**
     * Save the booking (create or update)
     * @returns {Promise<WorkshopBooking>} Saved WorkshopBooking instance
     */
    async save() {
        try {
            let data;
            
            if (this.id === 0) {
                // Create new booking
                data = await ApiService.post(Config.ENDPOINTS.BOOKINGS, this);
            } else {
                // Update existing booking
                data = await ApiService.put(`${Config.ENDPOINTS.BOOKINGS}/${this.id}`, this);
                if (data.success) {
                    return this; // Return current instance if API returns success without data
                }
            }
            
            // Update this instance with returned data
            Object.assign(this, data);
            return this;
        } catch (error) {
            console.error('Failed to save booking:', error);
            throw error;
        }
    }

    /**
     * Delete the booking
     * @returns {Promise<boolean>} Success status
     */
    async delete() {
        if (this.id === 0) {
            throw new Error('Cannot delete a booking that has not been saved');
        }
        
        try {
            await ApiService.delete(`${Config.ENDPOINTS.BOOKINGS}/${this.id}`);
            return true;
        } catch (error) {
            console.error(`Failed to delete booking with ID ${this.id}:`, error);
            throw error;
        }
    }

    /**
     * Create a new WorkshopBooking instance from form data
     * @param {HTMLFormElement} form - The booking form
     * @returns {WorkshopBooking} New WorkshopBooking instance
     */
    static fromForm(form) {
        const id = form.querySelector('#booking-id').value;
        const bookingDate = form.querySelector('#booking-date-input').value;
        const slotNumber = form.querySelector('#booking-slot').value;
        const description = form.querySelector('#booking-description').value;
        
        const vehicleSelect = form.querySelector('#booking-vehicle');
        const vehicleId = vehicleSelect.value;
        
        // Get vehicle details from the selected option's data attributes
        const selectedOption = vehicleSelect.options[vehicleSelect.selectedIndex];
        const vehicleMake = selectedOption.dataset.make || '';
        const vehicleModel = selectedOption.dataset.model || '';
        const licensePlate = selectedOption.dataset.license || '';
        const customerId = selectedOption.dataset.customerId || 0;
        const customerName = selectedOption.dataset.customerName || '';
        
        return new WorkshopBooking({
            id: id ? parseInt(id) : 0,
            bookingDate,
            slotNumber: parseInt(slotNumber),
            description,
            vehicleId: parseInt(vehicleId),
            vehicleMake,
            vehicleModel,
            licensePlate,
            customerId: parseInt(customerId),
            customerName
        });
    }

    /**
     * Get formatted time slot
     * @returns {string} Formatted time slot
     */
    getFormattedSlot() {
        return Config.formatSlot(this.slotNumber);
    }

    /**
     * Get formatted booking date
     * @returns {string} Formatted date
     */
    getFormattedDate() {
        return Config.formatDate(this.bookingDate);
    }
}