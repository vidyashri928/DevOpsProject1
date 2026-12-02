import express from "express";
import db from "../db/connection.js";

const router = express.Router();

// Get all the records
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id AS _id, name, position, level FROM records ORDER BY id"
    );
    res.status(200).send(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error reading records");
  }
});

// Get one record by id
router.get("/:id", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id AS _id, name, position, level FROM records WHERE id = ?",
      [req.params.id]
    );
    if (rows.length === 0) res.status(404).send("Not found");
    else res.status(200).send(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error reading record");
  }
});

// Create a record
router.post("/", async (req, res) => {
  try {
    const [result] = await db.query(
      "INSERT INTO records (name, position, level) VALUES (?, ?, ?)",
      [req.body.name, req.body.position, req.body.level]
    );
    res.status(201).send({ insertId: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error adding record");
  }
});

// Update a record
router.patch("/:id", async (req, res) => {
  try {
    const [result] = await db.query(
      "UPDATE records SET name = ?, position = ?, level = ? WHERE id = ?",
      [req.body.name, req.body.position, req.body.level, req.params.id]
    );
    res.status(200).send({ affectedRows: result.affectedRows });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error updating record");
  }
});

// Delete a record
router.delete("/:id", async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM records WHERE id = ?", [
      req.params.id,
    ]);
    res.status(200).send({ affectedRows: result.affectedRows });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting record");
  }
});

export default router;
