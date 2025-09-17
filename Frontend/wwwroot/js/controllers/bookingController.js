/**
 * Controller for handling workshop booking operations
 */
class BookingController {
    /**
     * Initialize the booking controller
     * @param {BookingView} view - The booking view instance
     */
    constructor(view) {
        this.view = view;
        this.bookings = [];
        this.vehicles = [];
        this.selectedDate = new Date();
        this.availableSlots = [];
        this.initEventListeners();
    }

    /**
     * Initialize event listeners
     */
    initEventListeners() {
        // Date selection
        document.getElementById('booking-date').addEventListener('change', (e) => {
            this.selectedDate = new Date(e.target.value);
            this.loadBookingsByDate(this.selectedDate);
        });

        // Add booking button
        document.getElementById('add-booking-btn').addEventListener('click', () => {
            this.loadVehiclesForDropdown().then(() => {
                this.view.showBookingForm(null, this.vehicles, this.availableSlots);
            });
        });

        // Form submission
        document.addEventListener('submit', (e) => {
            if (e.target.id === 'booking-form') {
                e.preventDefault();
                this.saveBooking();
            }
        });

        // Cancel button
        document.addEventListener('click', (e) => {
            if (e.target.id === 'cancel-booking-btn') {
                this.view.hideModal();
            }
        });

        // Vehicle selection in form
        document.addEventListener('change', (e) => {
            if (e.target.id === 'booking-vehicle-id') {
                this.updateServiceTypeBasedOnVehicle(e.target.value);
            }
        });

        // Table actions (using event delegation)
        document.getElementById('bookings-table-body').addEventListener('click', (e) => {
            const target = e.target;
            const row = target.closest('tr');
            if (!row) return;
            
            const bookingId = parseInt(row.dataset.id);
            
            if (target.classList.contains('edit-btn')) {
                this.editBooking(bookingId);
            } else if (target.classList.contains('delete-btn')) {
                this.deleteBooking(bookingId);
            } else if (target.classList.contains('complete-btn')) {
                this.completeBooking(bookingId);
            }
        });

        // Initialize with today's date
        const today = new Date();
        const dateInput = document.getElementById('booking-date');
        dateInput.valueAsDate = today;
        this.selectedDate = today;
    }

    /**
     * Load all bookings
     */
    async loadAllBookings() {
        try {
            this.view.showLoading();
            this.bookings = await WorkshopBooking.getAll();
            this.view.renderBookings(this.bookings);
            this.view.hideLoading();
        } catch (error) {
            this.view.showError('Failed to load bookings', error);
            this.view.hideLoading();
        }
    }

    /**
     * Load bookings for a specific date
     * @param {Date} date - The date to load bookings for
     */
    async loadBookingsByDate(date) {
        try {
            this.view.showLoading();
            this.bookings = await WorkshopBooking.getByDate(date);
            this.view.renderBookings(this.bookings);
            
            // Also load available slots for this date
            this.availableSlots = await WorkshopBooking.getAvailableSlots(date);
            this.view.renderAvailableSlots(this.availableSlots);
            
            this.view.hideLoading();
        } catch (error) {
            this.view.showError(`Failed to load bookings for ${date.toDateString()}`, error);
            this.view.hideLoading();
        }
    }

    /**
     * Load bookings for a specific vehicle
     * @param {number} vehicleId - The vehicle ID
     */
    async loadBookingsByVehicle(vehicleId) {
        try {
            this.view.showLoading();
            this.bookings = await WorkshopBooking.getByVehicleId(vehicleId);
            this.view.renderBookings(this.bookings);
            this.view.hideLoading();
        } catch (error) {
            this.view.showError(`Failed to load bookings for vehicle ${vehicleId}`, error);
            this.view.hideLoading();
        }
    }

    /**
     * Load vehicles for the dropdown
     */
    async loadVehiclesForDropdown() {
        try {
            this.vehicles = await Vehicle.getAll();
            return this.vehicles;
        } catch (error) {
            this.view.showError('Failed to load vehicles for dropdown', error);
            return [];
        }
    }

    /**
     * Update service type dropdown based on selected vehicle
     * @param {string} vehicleId - The selected vehicle ID
     */
    updateServiceTypeBasedOnVehicle(vehicleId) {
        if (!vehicleId) return;
        
        const vehicle = this.vehicles.find(v => v.id === parseInt(vehicleId));
        if (!vehicle) return;
        
        // This is a simple example - in a real app, you might have more complex logic
        // to determine recommended service types based on vehicle type, age, etc.
        const serviceTypeSelect = document.getElementById('booking-service-type');
        
        // Pre-select a service type based on vehicle type
        if (vehicle.type === 'Car') {
            serviceTypeSelect.value = 'Regular Service';
        } else if (vehicle.type === 'Motorcycle') {
            serviceTypeSelect.value = 'Motorcycle Service';
        } else if (vehicle.type === 'Truck') {
            serviceTypeSelect.value = 'Heavy Vehicle Service';
        }
    }

    /**
     * Save a booking (create or update)
     */
    async saveBooking() {
        try {
            const form = document.getElementById('booking-form');
            const booking = WorkshopBooking.fromForm(form);
            
            this.view.showLoading();
            
            // Check if the slot is available (only for new bookings)
            if (booking.id === 0) {
                const isAvailable = await WorkshopBooking.isSlotAvailable(booking.date, booking.slotNumber);
                if (!isAvailable) {
                    this.view.showError('This slot is no longer available. Please select another slot.');
                    this.view.hideLoading();
                    return;
                }
            }
            
            await booking.save();
            
            // Refresh the booking list for the current date
            await this.loadBookingsByDate(this.selectedDate);
            
            this.view.hideModal();
            this.view.showSuccess(booking.id === 0 ? 'Booking created successfully' : 'Booking updated successfully');
        } catch (error) {
            this.view.showError('Failed to save booking', error);
            this.view.hideLoading();
        }
    }

    /**
     * Edit a booking
     * @param {number} bookingId - The booking ID
     */
    async editBooking(bookingId) {
        try {
            this.view.showLoading();
            const booking = await WorkshopBooking.getById(bookingId);
            const vehicles = await this.loadVehiclesForDropdown();
            
            // Get available slots plus the current booking's slot
            const availableSlots = await WorkshopBooking.getAvailableSlots(booking.date);
            if (!availableSlots.includes(booking.slotNumber)) {
                availableSlots.push(booking.slotNumber);
                availableSlots.sort((a, b) => a - b);
            }
            
            this.view.showBookingForm(booking, vehicles, availableSlots);
            this.view.hideLoading();
        } catch (error) {
            this.view.showError('Failed to load booking for editing', error);
            this.view.hideLoading();
        }
    }

    /**
     * Delete a booking
     * @param {number} bookingId - The booking ID
     */
    async deleteBooking(bookingId) {
        if (!confirm('Are you sure you want to delete this booking?')) {
            return;
        }
        
        try {
            this.view.showLoading();
            const booking = await WorkshopBooking.getById(bookingId);
            await booking.delete();
            
            // Refresh the booking list
            await this.loadBookingsByDate(this.selectedDate);
            
            this.view.showSuccess('Booking deleted successfully');
        } catch (error) {
            this.view.showError('Failed to delete booking', error);
            this.view.hideLoading();
        }
    }

    /**
     * Mark a booking as completed
     * @param {number} bookingId - The booking ID
     */
    async completeBooking(bookingId) {
        try {
            this.view.showLoading();
            const booking = await WorkshopBooking.getById(bookingId);
            booking.status = 'Completed';
            await booking.save();
            
            // Refresh the booking list
            await this.loadBookingsByDate(this.selectedDate);
            
            this.view.showSuccess('Booking marked as completed');
        } catch (error) {
            this.view.showError('Failed to complete booking', error);
            this.view.hideLoading();
        }
    }

    /**
     * Prepare a booking for a specific vehicle
     * @param {number} vehicleId - The vehicle ID to book for
     */
    async prepareBookingForVehicle(vehicleId) {
        try {
            this.view.showLoading();
            const vehicles = await this.loadVehiclesForDropdown();
            const availableSlots = await WorkshopBooking.getAvailableSlots(this.selectedDate);
            
            // Create a new booking with the vehicle pre-selected
            const booking = new WorkshopBooking(0, this.selectedDate, 0, vehicleId, '', '', 'Scheduled');
            this.view.showBookingForm(booking, vehicles, availableSlots);
            this.view.hideLoading();
        } catch (error) {
            this.view.showError('Failed to prepare booking for vehicle', error);
            this.view.hideLoading();
        }
    }
}