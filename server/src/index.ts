import express from "express";
import { pool } from "./db.js";

const app = express();
const PORT = 3001;

app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Backend is working!" });
});

app.get("/api/health/db", async (req, res) => {
    try {
        const result = await pool.query("SELECT 1");

        res.json({
            status: "ok",
            database: "connected",
            result: result.rows
        });
    } catch (error) {
        console.error("Database health check failed");

        res.status(503).json({
            status: "error",
            database: "unavailable"
        });
    }   
});

app.get("/api/puzzles", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM puzzle_pieces ORDER BY piece_number ASC");

        res.json(result.rows);
    } catch (error) {
        console.error("Puzzle retrieval failed");

        res.status(503).json({
            status: "error",
            database: "unavailable"
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
