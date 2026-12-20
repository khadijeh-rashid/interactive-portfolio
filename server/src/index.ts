import express from "express";
import { pool } from "./db.js";
import type { ErrorRequestHandler } from "express";
import { findAvailablePosition } from "./puzzlePlacement.js";

const app = express();
const PORT = 3001;

app.use(express.json());

app.post("/api/puzzles", async (req, res) => {
    const allowedShapes = ["Shape 1", "Shape 2"];
    const allowedColors = ["Pink", "Purple", "Blue", "Orange", "Green"];
    const initialsPattern = /^[A-Z]{2}$/;

    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
        res.status(400).json({
            error: "Invalid request body"
        });
        return;
    }
    const { shape, color, initials } =  req.body;
    if(typeof shape !== 'string' || !allowedShapes.includes(shape)) {
        res.status(400).json({
            error: "Invalid shape"
        });
        return;
    }

    if(typeof color !== 'string' || !allowedColors.includes(color)) {
        res.status(400).json({
            error: "Invalid color"
        });
        return;
    }

    if(typeof initials !== 'string' || !initialsPattern.test(initials)) {
        res.status(400).json({
            error: "Invalid initials"
        });
        return;
    }

    try {
        const result = await pool.query(
            "SELECT row, col FROM puzzle_pieces"
        );

        const position = findAvailablePosition(shape, result.rows, 2);

        if(position === null) {
            res.status(500).json({
                error: "Unable to assign puzzle position."
            });
            return;
        }

        res.json({
            status: "ok",
            message: "Puzzle data is valid",
            position
        });
    } catch {
        console.error("Puzzle position retrieval failed");

        res.status(503).json({
            status: "error",
            database: "unavailable",
        });
    }
});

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
    } catch {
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
    } catch {
        console.error("Puzzle retrieval failed");

        res.status(503).json({
            status: "error",
            database: "unavailable"
        });
    }
});

const errorHandler: ErrorRequestHandler = (error, req, res, next) => {
    if (res.headersSent) {
        next(error);
        return;
    }

    if (error.type === "entity.parse.failed") {
        res.status(400).json({
            error: "Invalid JSON"
        });
        return;
    }

    if (error.type === "entity.too.large") {
        res.status(413).json({
            error: "Request body too large"
        });
        return;
    }

    console.error("Unexpected server error");

    res.status(500).json({
        error: "Internal server error"
    });
};

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
