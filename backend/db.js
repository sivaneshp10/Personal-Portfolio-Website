const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Ecom@12345",
    database: "personal_portfolio"
});

db.connect((err) => {
    if (err) {
        console.log("MySQL Connection Failed:", err.message);
        return;
    }

    console.log("MySQL Connected Successfully!");
});

module.exports = db;