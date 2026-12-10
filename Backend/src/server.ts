// lesss gooooooo

import dotenv from "dotenv";
const config = dotenv.config();

import express from "express";
const app = express()
const PORT = process.env.PORT || 3000;

// requests get---
// helth check

app.get("/health", (_req, res) => {
    res.json({ ok: true });
});












//listen

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})