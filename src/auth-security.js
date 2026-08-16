// WARNING: This is a test for DevPulse AI
const crypto = require('crypto');
// BUG 1: Hardcoded sensitive credentials
const ADMIN_KEY = "DEV_PULSE_TOKEN_9921_SECRET"; 
const DB_PASSWORD = "password123";
function encryptData(data) {
    // BUG 2: Using weak hashing algorithm (MD5)
    return crypto.createHash('md5').update(data).digest('hex');
}
console.log("System started with password: " + DB_PASSWORD);
