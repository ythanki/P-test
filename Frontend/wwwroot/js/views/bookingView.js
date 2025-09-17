/**
 * View class for handling workshop booking UI rendering
 */
class BookingView {
    /**
     * Initialize the booking view
     */
    constructor() {
        this.bookingTableBody = document.getElementById('bookings-table-body');
        this.bookingModal = document.getElementById('booking-modal');
        this.slotsGrid = document.getElementById('booking-slots-grid');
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
     * Render bookings to the table
     * @param {Array<WorkshopBooking>} bookings - The bookings to render
     */
    renderBookings(bookings) {
        this.bookingTableBody.innerHTML = '';
        
        if (bookings.length === 0) {
            this.bookingTableBody.innerHTML = `
                <tr>
                    <td colspan="7" class="text-center">No bookings found</td>
                </tr>
            `;
            return;
        }
        
        bookings.forEach(booking => {
            const row = document.createElement('tr');
            row.dataset.id = booking.id;
            
            // Determine status class
            let statusClass = '';
            if (booking.status === 'Completed') {
                statusClass = 'status-completed';
            } else if (booking.status === 'In Progress') {
                statusClass = 'status-in-progress';
            } else if (booking.status === 'Cancelled') {
                statusClass = 'status-cancelled';
            }
            
            // Format date
            const formattedDate = new Date(booking.date).toLocaleDateString();
            
            // Format time slot
            const slotTime = Config.getTimeForSlot(booking.slotNumber);
            
            row.innerHTML = `
                <td>${formattedDate}</td>
                <td>${slotTime}</td>
                <td>${booking.vehicleInfo}</td>
                <td>${booking.serviceType}</td>
                <td>${booking.notes || '-'}</td>
                <td class="${statusClass}">${booking.status}</td>
                <td class="actions">
                    <button class="btn btn-sm edit-btn" title="Edit"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-sm delete-btn" title="Delete"><i class="fas fa-trash"></i></button>
                    ${booking.status !== 'Completed' ? `<button class="btn btn-sm complete-btn" title="Mark as Completed"><i class="fas fa-check"></i></button>` : ''}
                </td>
            `;
            this.bookingTableBody.appendChild(row);
        });
    }

    /**
     * Render available slots grid
     * @param {Array<number>} availableSlots - The available slot numbers
     */
    renderAvailableSlots(availableSlots) {
        this.slotsGrid.innerHTML = '';
        
        // Create a grid of all possible slots
        const totalSlots = Config.TOTAL_SLOTS;
        
        for (let i = 1; i <= totalSlots; i++) {
            const slotTime = Config.getTimeForSlot(i);
            const isAvailable = availableSlots.includes(i);
            
            const slotElement = document.createElement('div');
            slotElement.className = `slot ${isAvailable ? 'available' : 'booked'}`;
            slotElement.dataset.slotNumber = i;
            slotElement.innerHTML = `<span class="slot-time">${slotTime}</span>`;
            
            if (isAvailable) {
                slotElement.addEventListener('click', () => {
                    // When clicked, show booking form with this slot pre-selected
                    const dateInput = document.getElementById('booking-date');
                    const date = new Date(dateInput.value);
                    this.triggerAddBooking(date, i);
                });
            }
            
            this.slotsGrid.appendChild(slotElement);
        }
    }

    /**
     * Trigger add booking with pre-selected slot
     * @param {Date} date - The selected date
     * @param {number} slotNumber - The selected slot number
     */
    triggerAddBooking(date, slotNumber) {
        // This would be called from the controller
        // For now, just log the action
        console.log(`Would add booking for date ${date.toDateString()} and slot ${slotNumber}`);
    }

    /**
     * Show booking form modal
     * @param {WorkshopBooking} booking - The booking to edit (null for new booking)
     * @param {Array<Vehicle>} vehicles - The vehicles for dropdown
     * @param {Array<number>} availableSlots - The available slot numbers
     */
    showBookingForm(booking = null, vehicles = [], availableSlots = []) {
        const form = document.getElementById('booking-form');
        const title = document.getElementById('booking-modal-title');
        const vehicleSelect = document.getElementById('booking-vehicle-id');
        const slotSelect = document.getElementById('booking-slot-number');
        
        // Set form title
        title.textContent = booking ? 'Edit Booking' : 'Add New Booking';
        
        // Reset form
        form.reset();
        
        // Populate vehicle dropdown
        vehicleSelect.innerHTML = '<option value="">Select Vehicle</option>';
        vehicles.forEach(vehicle => {
            const option = document.createElement('option');
            option.value = vehicle.id;
            option.textContent = vehicle.getDisplayName();
            vehicleSelect.appendChild(option);
        });
        
        // Populate slot dropdown
        slotSelect.innerHTML = '<option value="">Select Time Slot</option>';
        availableSlots.forEach(slotNumber => {
            const option = document.createElement('option');
            option.value = slotNumber;
            option.textContent = Config.getTimeForSlot(slotNumber);
            slotSelect.appendChild(option);
        });
        
        // Fill form with booking data if editing
        if (booking) {
            form.elements['booking-id'].value = booking.id;
            
            if (booking.date) {
                // Format date for input field (YYYY-MM-DD)
                const date = new Date(booking.date);
                const formattedDate = date.toISOString().split('T')[0];
                form.elements['booking-date'].value = formattedDate;
            }
            
            form.elements['booking-slot-number'].value = booking.slotNumber;
            form.elements['booking-vehicle-id'].value = booking.vehicleId;
            form.elements['booking-service-type'].value = booking.serviceType;
            form.elements['booking-notes'].value = booking.notes;
            form.elements['booking-status'].value = booking.status;
        } else {
            form.elements['booking-id'].value = 0;
            
            // Set today's date as default
            const today = new Date();
            const formattedDate = today.toISOString().split('T')[0];
            form.elements['booking-date'].value = formattedDate;
            
            // Default status for new bookings
            form.elements['booking-status'].value = 'Scheduled';
        }
        
        // Show modal
        this.bookingModal.classList.remove('hidden');
    }

    /**
     * Hide modal
     */
    hideModal() {
        this.bookingModal.classList.add('hidden');
    }
}