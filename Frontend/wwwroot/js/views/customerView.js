/**
 * View class for handling customer UI rendering
 */
class CustomerView {
    /**
     * Initialize the customer view
     */
    constructor() {
        this.customerTableBody = document.getElementById('customers-table-body');
        this.customerModal = document.getElementById('customer-modal');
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
     * Render customers to the table
     * @param {Array<Customer>} customers - The customers to render
     */
    renderCustomers(customers) {
        this.customerTableBody.innerHTML = '';
        
        if (customers.length === 0) {
            this.customerTableBody.innerHTML = `
                <tr>
                    <td colspan="5" class="text-center">No customers found</td>
                </tr>
            `;
            return;
        }
        
        customers.forEach(customer => {
            const row = document.createElement('tr');
            row.dataset.id = customer.id;
            row.innerHTML = `
                <td>${customer.name}</td>
                <td>${customer.email}</td>
                <td>${customer.phone}</td>
                <td>${customer.address}</td>
                <td class="actions">
                    <button class="btn btn-sm view-vehicles-btn" title="View Vehicles"><i class="fas fa-car"></i></button>
                    <button class="btn btn-sm edit-btn" title="Edit"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-sm delete-btn" title="Delete"><i class="fas fa-trash"></i></button>
                </td>
            `;
            this.customerTableBody.appendChild(row);
        });
    }

    /**
     * Show customer form modal
     * @param {Customer} customer - The customer to edit (null for new customer)
     */
    showCustomerForm(customer = null) {
        const form = document.getElementById('customer-form');
        const title = document.getElementById('customer-modal-title');
        
        // Set form title
        title.textContent = customer ? 'Edit Customer' : 'Add New Customer';
        
        // Reset form
        form.reset();
        
        // Fill form with customer data if editing
        if (customer) {
            form.elements['customer-id'].value = customer.id;
            form.elements['customer-name'].value = customer.name;
            form.elements['customer-email'].value = customer.email;
            form.elements['customer-phone'].value = customer.phone;
            form.elements['customer-address'].value = customer.address;
        } else {
            form.elements['customer-id'].value = 0;
        }
        
        // Show modal
        this.customerModal.classList.remove('hidden');
    }

    /**
     * Hide modal
     */
    hideModal() {
        this.customerModal.classList.add('hidden');
    }
}