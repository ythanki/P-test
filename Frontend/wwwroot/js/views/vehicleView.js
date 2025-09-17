/**
 * View class for handling vehicle UI rendering
 */
class VehicleView {
    /**
     * Initialize the vehicle view
     */
    constructor() {
        this.vehicleTableBody = document.getElementById('vehicles-table-body');
        this.vehicleModal = document.getElementById('vehicle-modal');
        this.loadingIndicator = document.getElementById('loading-indicator');
        this.messageContainer = document.getElementById('message-container');
    }

    /**
     * Show loading indicator
     */
    showLoading() {
        this.loadingIndicator.classList.remove('hidden');
    }

    /**
     * Hide loading indicator
     */
    hideLoading() {
        this.loadingIndicator.classList.add('hidden');
    }

    /**
     * Show success message
     * @param {string} message - The success message
     */
    showSuccess(message) {
        this.messageContainer.innerHTML = `<div class="alert alert-success">${message}</div>`;
        setTimeout(() => {
            this.messageContainer.innerHTML = '';
        }, 3000);
    }

    /**
     * Show error message
     * @param {string} message - The error message
     * @param {Error} error - The error object (optional)
     */
    showError(message, error = null) {
        let errorMessage = message;
        if (error && error.message) {
            errorMessage += `: ${error.message}`;
        }
        this.messageContainer.innerHTML = `<div class="alert alert-error">${errorMessage}</div>`;
        setTimeout(() => {
            this.messageContainer.innerHTML = '';
        }, 5000);
        this.hideLoading();
    }

    /**
     * Render vehicles to the table
     * @param {Array<Vehicle>} vehicles - The vehicles to render
     */
    renderVehicles(vehicles) {
        this.vehicleTableBody.innerHTML = '';
        
        if (vehicles.length === 0) {
            this.vehicleTableBody.innerHTML = `
                <tr>
                    <td colspan="7" class="text-center">No vehicles found</td>
                </tr>
            `;
            return;
        }
        
        vehicles.forEach(vehicle => {
            const row = document.createElement('tr');
            row.dataset.id = vehicle.id;
            
            // Calculate if service is due
            const serviceDue = vehicle.isServiceDue();
            const serviceDueClass = serviceDue ? 'service-due' : '';
            
            row.innerHTML = `
                <td>${vehicle.make}</td>
                <td>${vehicle.model}</td>
                <td>${vehicle.year}</td>
                <td>${vehicle.licensePlate}</td>
                <td>${vehicle.customerName}</td>
                <td class="${serviceDueClass}">${vehicle.lastServiceDate ? new Date(vehicle.lastServiceDate).toLocaleDateString() : 'Never'}</td>
                <td class="actions">
                    <button class="btn btn-sm book-service-btn" title="Book Service"><i class="fas fa-calendar-plus"></i></button>
                    <button class="btn btn-sm edit-btn" title="Edit"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-sm delete-btn" title="Delete"><i class="fas fa-trash"></i></button>
                </td>
            `;
            this.vehicleTableBody.appendChild(row);
        });
    }

    /**
     * Show vehicle form modal
     * @param {Vehicle} vehicle - The vehicle to edit (null for new vehicle)
     * @param {Array<Customer>} customers - The customers for dropdown
     */
    showVehicleForm(vehicle = null, customers = []) {
        const form = document.getElementById('vehicle-form');
        const title = document.getElementById('vehicle-modal-title');
        const customerSelect = document.getElementById('vehicle-customer-id');
        
        // Set form title
        title.textContent = vehicle ? 'Edit Vehicle' : 'Add New Vehicle';
        
        // Reset form
        form.reset();
        
        // Populate customer dropdown
        customerSelect.innerHTML = '<option value="">Select Customer</option>';
        customers.forEach(customer => {
            const option = document.createElement('option');
            option.value = customer.id;
            option.textContent = customer.name;
            customerSelect.appendChild(option);
        });
        
        // Fill form with vehicle data if editing
        if (vehicle) {
            form.elements['vehicle-id'].value = vehicle.id;
            form.elements['vehicle-make'].value = vehicle.make;
            form.elements['vehicle-model'].value = vehicle.model;
            form.elements['vehicle-year'].value = vehicle.year;
            form.elements['vehicle-license-plate'].value = vehicle.licensePlate;
            form.elements['vehicle-type'].value = vehicle.type;
            form.elements['vehicle-customer-id'].value = vehicle.customerId;
            
            if (vehicle.lastServiceDate) {
                // Format date for input field (YYYY-MM-DD)
                const date = new Date(vehicle.lastServiceDate);
                const formattedDate = date.toISOString().split('T')[0];
                form.elements['vehicle-last-service-date'].value = formattedDate;
            }
        } else {
            form.elements['vehicle-id'].value = 0;
        }
        
        // Show modal
        this.vehicleModal.classList.remove('hidden');
    }

    /**
     * Hide modal
     */
    hideModal() {
        this.vehicleModal.classList.add('hidden');
    }
}