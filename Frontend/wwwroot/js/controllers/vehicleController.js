/**
 * Controller for handling vehicle-related operations
 */
class VehicleController {
    /**
     * Initialize the vehicle controller
     * @param {VehicleView} view - The vehicle view instance
     */
    constructor(view) {
        this.view = view;
        this.vehicles = [];
        this.customers = [];
        this.initEventListeners();
    }

    /**
     * Initialize event listeners
     */
    initEventListeners() {
        // Add vehicle button
        document.getElementById('add-vehicle-btn').addEventListener('click', () => {
            this.loadCustomersForDropdown().then(() => {
                this.view.showVehicleForm(null, this.customers);
            });
        });

        // Vehicle search
        document.getElementById('vehicle-search-btn').addEventListener('click', () => {
            this.searchVehicles();
        });

        document.getElementById('vehicle-search').addEventListener('keyup', (e) => {
            if (e.key === 'Enter') {
                this.searchVehicles();
            }
        });

        // Form submission
        document.addEventListener('submit', (e) => {
            if (e.target.id === 'vehicle-form') {
                e.preventDefault();
                this.saveVehicle();
            }
        });

        // Cancel button
        document.addEventListener('click', (e) => {
            if (e.target.id === 'cancel-vehicle-btn') {
                this.view.hideModal();
            }
        });

        // Table actions (using event delegation)
        document.getElementById('vehicles-table-body').addEventListener('click', (e) => {
            const target = e.target;
            const row = target.closest('tr');
            if (!row) return;
            
            const vehicleId = parseInt(row.dataset.id);
            
            if (target.classList.contains('edit-btn')) {
                this.editVehicle(vehicleId);
            } else if (target.classList.contains('delete-btn')) {
                this.deleteVehicle(vehicleId);
            } else if (target.classList.contains('book-service-btn')) {
                this.bookService(vehicleId);
            }
        });
    }

    /**
     * Load all vehicles
     */
    async loadVehicles() {
        try {
            this.view.showLoading();
            this.vehicles = await Vehicle.getAll();
            this.view.renderVehicles(this.vehicles);
            this.view.hideLoading();
        } catch (error) {
            this.view.showError('Failed to load vehicles', error);
            this.view.hideLoading();
        }
    }

    /**
     * Load vehicles for a specific customer
     * @param {number} customerId - The customer ID
     */
    async loadVehiclesByCustomer(customerId) {
        try {
            this.view.showLoading();
            this.vehicles = await Vehicle.getByCustomerId(customerId);
            this.view.renderVehicles(this.vehicles);
            this.view.hideLoading();
        } catch (error) {
            this.view.showError(`Failed to load vehicles for customer ${customerId}`, error);
            this.view.hideLoading();
        }
    }

    /**
     * Load vehicles due for service
     */
    async loadVehiclesDueForService() {
        try {
            this.view.showLoading();
            this.vehicles = await Vehicle.getDueForService();
            this.view.renderVehicles(this.vehicles);
            this.view.hideLoading();
        } catch (error) {
            this.view.showError('Failed to load vehicles due for service', error);
            this.view.hideLoading();
        }
    }

    /**
     * Load customers for the dropdown
     */
    async loadCustomersForDropdown() {
        try {
            this.customers = await Customer.getAll();
            return this.customers;
        } catch (error) {
            this.view.showError('Failed to load customers for dropdown', error);
            return [];
        }
    }

    /**
     * Search vehicles
     */
    searchVehicles() {
        const query = document.getElementById('vehicle-search').value.trim().toLowerCase();
        
        if (query === '') {
            // If search is empty, show all vehicles
            this.view.renderVehicles(this.vehicles);
            return;
        }
        
        // Filter vehicles based on the search query
        const filteredVehicles = this.vehicles.filter(vehicle => {
            return vehicle.make.toLowerCase().includes(query) ||
                   vehicle.model.toLowerCase().includes(query) ||
                   vehicle.licensePlate.toLowerCase().includes(query) ||
                   vehicle.customerName.toLowerCase().includes(query);
        });
        
        this.view.renderVehicles(filteredVehicles);
    }

    /**
     * Save a vehicle (create or update)
     */
    async saveVehicle() {
        try {
            const form = document.getElementById('vehicle-form');
            const vehicle = Vehicle.fromForm(form);
            
            this.view.showLoading();
            await vehicle.save();
            
            // Refresh the vehicle list
            await this.loadVehicles();
            
            this.view.hideModal();
            this.view.showSuccess(vehicle.id === 0 ? 'Vehicle created successfully' : 'Vehicle updated successfully');
        } catch (error) {
            this.view.showError('Failed to save vehicle', error);
            this.view.hideLoading();
        }
    }

    /**
     * Edit a vehicle
     * @param {number} vehicleId - The vehicle ID
     */
    async editVehicle(vehicleId) {
        try {
            this.view.showLoading();
            const vehicle = await Vehicle.getById(vehicleId);
            const customers = await this.loadCustomersForDropdown();
            this.view.showVehicleForm(vehicle, customers);
            this.view.hideLoading();
        } catch (error) {
            this.view.showError('Failed to load vehicle for editing', error);
            this.view.hideLoading();
        }
    }

    /**
     * Delete a vehicle
     * @param {number} vehicleId - The vehicle ID
     */
    async deleteVehicle(vehicleId) {
        if (!confirm('Are you sure you want to delete this vehicle?')) {
            return;
        }
        
        try {
            this.view.showLoading();
            const vehicle = await Vehicle.getById(vehicleId);
            await vehicle.delete();
            
            // Refresh the vehicle list
            await this.loadVehicles();
            
            this.view.showSuccess('Vehicle deleted successfully');
        } catch (error) {
            this.view.showError('Failed to delete vehicle', error);
            this.view.hideLoading();
        }
    }

    /**
     * Book a service for a vehicle
     * @param {number} vehicleId - The vehicle ID
     */
    bookService(vehicleId) {
        // This would typically switch to the bookings tab and pre-select this vehicle
        const vehicle = this.vehicles.find(v => v.id === vehicleId);
        if (vehicle) {
            alert(`Booking service for ${vehicle.make} ${vehicle.model} (${vehicle.licensePlate}). This would typically switch to the bookings tab.`);
            
            // In a real implementation, we would do something like:
            // app.showBookingsTab();
            // app.bookingController.prepareBookingForVehicle(vehicleId);
        }
    }
}