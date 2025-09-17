/**
 * Main application class
 */
class App {
    /**
     * Initialize the application
     */
    constructor() {
        // Initialize views
        this.customerView = new CustomerView();
        this.vehicleView = new VehicleView();
        this.bookingView = new BookingView();
        
        // Initialize controllers
        this.customerController = new CustomerController(this.customerView);
        this.vehicleController = new VehicleController(this.vehicleView);
        this.bookingController = new BookingController(this.bookingView);
        
        // Set up tab navigation
        this.initTabs();
        
        // Load initial data
        this.loadInitialData();
    }

    /**
     * Initialize tab navigation
     */
    initTabs() {
        const tabs = document.querySelectorAll('.tab-button');
        const tabContents = document.querySelectorAll('.tab-content');
        
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                // Remove active class from all tabs and contents
                tabs.forEach(t => t.classList.remove('active'));
                tabContents.forEach(c => c.classList.add('hidden'));
                
                // Add active class to clicked tab and show corresponding content
                tab.classList.add('active');
                const tabId = tab.dataset.tab;
                document.getElementById(`${tabId}-tab`).classList.remove('hidden');
                
                // Load data for the selected tab
                this.loadDataForTab(tabId);
            });
        });
        
        // Set default active tab
        if (tabs.length > 0) {
            tabs[0].click();
        }
    }

    /**
     * Load data for the selected tab
     * @param {string} tabId - The ID of the selected tab
     */
    loadDataForTab(tabId) {
        switch (tabId) {
            case 'customers':
                this.customerController.loadCustomers();
                break;
            case 'vehicles':
                this.vehicleController.loadVehicles();
                break;
            case 'bookings':
                // For bookings, we load by the currently selected date
                const dateInput = document.getElementById('booking-date');
                const selectedDate = dateInput.valueAsDate || new Date();
                this.bookingController.loadBookingsByDate(selectedDate);
                break;
        }
    }

    /**
     * Load initial data
     */
    loadInitialData() {
        // This method can be used to load any data needed at startup
        // For now, we'll rely on the tab initialization to load the initial data
    }

    /**
     * Show a specific tab
     * @param {string} tabId - The ID of the tab to show
     */
    showTab(tabId) {
        const tab = document.querySelector(`.tab-button[data-tab="${tabId}"]`);
        if (tab) {
            tab.click();
        }
    }

    /**
     * Show bookings tab and prepare booking for a specific vehicle
     * @param {number} vehicleId - The vehicle ID to book for
     */
    showBookingsTabForVehicle(vehicleId) {
        this.showTab('bookings');
        this.bookingController.prepareBookingForVehicle(vehicleId);
    }
}

/**
 * Initialize the application when the DOM is loaded
 */
document.addEventListener('DOMContentLoaded', () => {
    // Initialize the application
    window.app = new App();
});