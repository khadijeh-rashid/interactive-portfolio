import express from "express";
import { pool } from "./db.js";
import type { ErrorRequestHandler } from "express";
import type { PoolClient } from "pg";
import { findAvailablePosition } from "./puzzlePlacement.js";

const app = express();
const PORT = 3001;

app.use(express.json());

app.post("/api/puzzles", async (req, res) => {
    const allowedShapes = ["Shape 1", "Shape 2"];
    const allowedColors = ["Pink", "Purple", "Blue", "Orange", "Green"];
    const initialsPattern = /^[A-Z]{2}$/;
    const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
        res.status(400).json({
            error: "Invalid request body"
        });
        return;
    }
    const { shape, color, initials, id } = req.body;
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

    if(
        typeof initials !== 'string' ||
        initials.length !== 2 ||
        !initialsPattern.test(initials)
    ) {
        res.status(400).json({
            error: "Invalid initials"
        });
        return;
    }

    if(
        typeof id !== 'string' ||
        id.length !== 36 ||
        !uuidPattern.test(id)
    ) {
        res.status(400).json({
            error: "Invalid submission ID"
        });
        return;
    }

    let client: PoolClient | undefined;
    let discardClient = false;

    try {
        client = await pool.connect();
        await client.query("BEGIN");
        await client.query("SELECT pg_advisory_xact_lock(1)");
        const existingPuzzle = await client.query(
            "SELECT * FROM puzzle_pieces WHERE id = $1",
            [id]
        );

        if(existingPuzzle.rows.length) {
            const piece = existingPuzzle.rows[0];

            const isSamePuzzle =
                piece.shape === shape &&
                piece.color === color &&
                piece.initials === initials;
            if(!isSamePuzzle) {
                await client.query("ROLLBACK");
                res.status(409).json({
                    error: "Submission ID already exists with different puzzle data"
                });
                return;
            }

            await client.query("COMMIT");
            res.status(200).json(piece);
            return;
        }

        const result = await client.query(
            "SELECT row, col FROM puzzle_pieces"
        );

        const position = findAvailablePosition(shape, result.rows, 2);

        if(position === null) {
            await client.query("ROLLBACK");
            res.status(500).json({
                error: "Unable to assign puzzle position."
            });
            return;
        }

        const insertedPuzzle = await client.query(
            `INSERT INTO puzzle_pieces (id, shape, color, initials, row, col)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *`,
            [id, shape, color, initials, position.row, position.col]
        );
        await client.query("COMMIT");

        res.status(201).json(insertedPuzzle.rows[0]);
    } catch {
        if (client) {
            try {
                await client.query("ROLLBACK");
            } catch {
                discardClient = true;
                console.error("Transaction rollback failed");
            }
        }

        console.error("Puzzle submission failed");

        res.status(503).json({
            status: "error",
            database: "unavailable",
        });
    } finally {
        client?.release(discardClient);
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
