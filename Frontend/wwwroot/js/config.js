/**
 * Configuration settings for the Automotive Workshop Management System
 */
class Config {
    // API base URL
    static API_BASE_URL = 'https://localhost:7292/api';
    
    // API endpoints
    static ENDPOINTS = {
        CUSTOMERS: '/customers',
        VEHICLES: '/vehicles',
        BOOKINGS: '/workshopbookings',
        AVAILABLE_SLOTS: '/workshopbookings/available-slots',
        CHECK_SLOT: '/workshopbookings/check-slot'
    };
    
    // Number of workshop slots per day
    static TOTAL_SLOTS = 8;
    
    // Working hours (for display purposes)
    static WORKING_HOURS = [
        '9:00 AM - 10:00 AM',
        '10:00 AM - 11:00 AM',
        '11:00 AM - 12:00 PM',
        '12:00 PM - 1:00 PM',
        '2:00 PM - 3:00 PM',
        '3:00 PM - 4:00 PM',
        '4:00 PM - 5:00 PM',
        '5:00 PM - 6:00 PM'
    ];
    
    // Date format for display
    static formatDate(dateString) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    }
    
    // Short date format
    static formatShortDate(dateString) {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    }
    
    // Format time slot for display
    static formatSlot(slotNumber) {
        if (slotNumber < 1 || slotNumber > this.TOTAL_SLOTS) {
            return 'Invalid slot';
        }
        return this.WORKING_HOURS[slotNumber - 1];
    }
}