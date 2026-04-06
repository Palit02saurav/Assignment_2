import express from "express";
import cors from "cors";
import mysql from "mysql2";

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Kolp9090@", 
    database: "authdb"
});

db.connect((err) => {
    if (err) {
        console.log("DB Connection Failed:", err);
    } else {
        console.log("MySQL Connected");
    }
});

app.post("/signup", (req, res) => {
    const { firstName, lastName, school, gender, age, email, password } = req.body;
    const sql = "INSERT INTO users (firstName, lastName, school, gender, age, email, password) VALUES (?, ?, ?, ?, ?, ?, ?)";

    db.query(sql, [firstName, lastName, school, gender, age, email, password], (err, result) => {
        if (err) {
            return res.json({ message: "User already exists or error" });
        }
        res.json({ user: req.body });
    });
});










app.post("/login", (req, res) => {
    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email = ? AND password = ?";

    db.query(sql, [email, password], (err, result) => {
        if (err) return res.json({ message: "Error" });

        if (result.length > 0) {
            res.json({ user: result[0] });
        } else {
            res.json({ message: "Invalid credentials" });
        }
    });
});






app.get("/users", (req, res) => {
    db.query("SELECT * FROM users", (err, result) => {
        if (err) return res.json([]);
        res.json(result);
    });
});





app.put("/update", (req, res) => {
    const { firstName, lastName, school, gender, age, email } = req.body;

    const sql = "UPDATE users SET firstName=?, lastName=?, school=?, gender=?, age=? WHERE email=?";

    db.query(sql, [firstName, lastName, school, gender, age, email], (err, result) => {
        if (err) return res.json({ message: "Update failed" });

        res.json({ message: "Profile updated successfully" });
    });
});




app.listen(5000, () => {
    console.log("Server running on port 5000");
});
