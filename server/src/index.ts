import express from "express";

const app = express();
const PORT = 3001;

app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Backend is working!" });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});