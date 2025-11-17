function simulateAPIRequest(endpoint) {
    return new Promise((resolve, reject) => {
        
        // If error mode turned on
        if (window.API_MODE === "404") {
            return reject({ code: 404, error: "Not Found" });
        }

        if (window.API_MODE === "TIMEOUT") {
            return setTimeout(() => reject({ code: "TIMEOUT", error: "API Timeout" }), 5000);
        }

        if (window.API_MODE === "INVALID_JSON") {
            return reject({ code: 422, error: "Invalid JSON Response" });
        }

        // Success
        resolve({ status: "success", endpoint, time: Date.now() });
    });
}

function simulate404(){ window.API_MODE = "404"; logError("404 Simulation Enabled", {}); }
function simulateTimeout(){ window.API_MODE = "TIMEOUT"; logError("Timeout Mode Enabled", {}); }
function simulateInvalidJSON(){ window.API_MODE = "INVALID_JSON"; logError("Invalid JSON Enabled", {}); }
