const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Personal Portfolio Backend Running!");
});

app.get("/api/projects", (req, res) => {
    const sql = "SELECT * FROM projects";

    db.query(sql, (err, results) => {
        if (err) {
            console.log("Database Error:", err.message);

            return res.status(500).json({
                error: "Failed to fetch projects"
            });
        }

        res.json(results);
    });
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});