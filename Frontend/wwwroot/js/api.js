/**
 * API Service for handling all HTTP requests to the backend
 */
class ApiService {
    /**
     * Send a GET request to the API
     * @param {string} endpoint - The API endpoint
     * @param {Object} params - Query parameters (optional)
     * @returns {Promise<any>} - The response data
     */
    static async get(endpoint, params = {}) {
        try {
            // Use jQuery AJAX for GET request
            return await $.ajax({
                url: Config.API_BASE_URL + endpoint,
                type: 'GET',
                data: params,
                dataType: 'json',
                contentType: 'application/json'
            });
        } catch (error) {
            console.error('API GET request failed:', error);
            throw error;
        }
    }
    
    /**
     * Send a POST request to the API
     * @param {string} endpoint - The API endpoint
     * @param {Object} data - The data to send
     * @returns {Promise<any>} - The response data
     */
    static async post(endpoint, data) {
        try {
            // Use jQuery AJAX for POST request
            return await $.ajax({
                url: Config.API_BASE_URL + endpoint,
                type: 'POST',
                data: JSON.stringify(data),
                dataType: 'json',
                contentType: 'application/json'
            });
        } catch (error) {
            console.error('API POST request failed:', error);
            throw error;
        }
    }
    
    /**
     * Send a PUT request to the API
     * @param {string} endpoint - The API endpoint
     * @param {Object} data - The data to send
     * @returns {Promise<any>} - The response data
     */
    static async put(endpoint, data) {
        try {
            // Use jQuery AJAX for PUT request
            return await $.ajax({
                url: Config.API_BASE_URL + endpoint,
                type: 'PUT',
                data: JSON.stringify(data),
                dataType: 'json',
                contentType: 'application/json',
                // Handle 204 No Content responses
                complete: function(xhr) {
                    if (xhr.status === 204) {
                        return { success: true };
                    }
                }
            });
        } catch (error) {
            console.error('API PUT request failed:', error);
            throw error;
        }
    }
    
    /**
     * Send a DELETE request to the API
     * @param {string} endpoint - The API endpoint
     * @returns {Promise<any>} - The response data
     */
    static async delete(endpoint) {
        try {
            // Use jQuery AJAX for DELETE request
            return await $.ajax({
                url: Config.API_BASE_URL + endpoint,
                type: 'DELETE',
                dataType: 'json'
            });
            
            // For DELETE requests, APIs typically return 204 No Content
            if (response.status === 204) {
                return { success: true };
            }
            
            return await response.json();
        } catch (error) {
            console.error('API DELETE request failed:', error);
            throw error;
        }
    }
}