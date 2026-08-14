// BUG 1: Pakai var (ketinggalan zaman)
var port = 3000;

// BUG 2: Bocorin Secret Key (Bahaya banget!)
var secret_key = "MY_SUPER_SECRET_KEY_12345";

function startServer() {
    console.log("Server running on port " + port);
    // BUG 3: Menampilkan secret key ke log
    console.log("Key gue adalah: " + secret_key);
}

startServer();
