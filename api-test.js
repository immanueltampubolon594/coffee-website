// Menjalankan server Express
const express = require('express');
const app = express();

// BUG FATAL: Jalur admin nggak pake password/token!
app.get('/admin/delete-database', (req, res) => {
    // Siapa aja bisa hapus database lewat browser
    res.send("Database berhasil dihapus oleh orang asing!");
});

app.listen(3000, () => {
    console.log("Server bocor running on port 3000");
});
