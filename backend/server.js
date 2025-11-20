const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // your MySQL password
  database: "Kigali_innovation_DB"
});

db.connect((err) => {
  if (err) {
    console.log("DB connection error:", err);
  } else {
    console.log("Connected to MySQL");
  }
});

// Get all clients
app.get("/clients", (req, res) => {
  const sql = "SELECT * FROM clients"; // fetch all columns
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// Add new client
app.post("/clients", (req, res) => {
  const { Names, Sex, Address, Phone, Email } = req.body;
  const sql = "INSERT INTO clients (Names, Sex, Address, Phone, Email) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [Names, Sex, Address, Phone, Email], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.status(201).json({ message: "Client added", id: result.insertId });
  });
});

// Update client by ID
app.put("/clients/:id", (req, res) => {
  const { id } = req.params;
  const { Names, Sex, Address, Phone, Email } = req.body;
  const sql = "UPDATE clients SET Names = ?, Sex = ?, Address = ?, Phone = ?, Email = ? WHERE ID = ?";
  db.query(sql, [Names, Sex, Address, Phone, Email, id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Client updated" });
  });
});

// Delete client by ID
app.delete("/clients/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM clients WHERE ID = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Client deleted" });
  });
});

app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
