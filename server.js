const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// 🔹 Connect to AWS RDS
const db = mysql.createConnection({
    host: "database-1.cb2i8mqo00ci.ap-south-2.rds.amazonaws.com",
    user: "admin",
    password: "root1234",
    database: "userdb",
    port: 3306
});

db.connect((err) => {
    if (err) {
        console.log("Database connection failed:", err);
    } else {
        console.log("Connected to RDS MySQL");
    }
});

// 🔹 API to insert data
app.post("/submit", (req, res) => {
    const { name, age, gender } = req.body;

    const sql = "INSERT INTO users (name, age, gender) VALUES (?, ?, ?)";

    db.query(sql, [name, age, gender], (err, result) => {
        if (err) {
            res.json({ message: "Error inserting data" });
        } else {
            res.json({ message: "Data stored successfully!" });
        }
    });
});

app.listen(3000,() => {
    console.log("Server running on http://localhost:3000");
});