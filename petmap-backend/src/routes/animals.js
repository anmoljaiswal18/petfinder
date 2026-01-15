import express from "express";
import multer from "multer";
import pool from "../db.js";
import { authMiddleware } from "../middlewares/auth.js";
import { generateQR } from "../services/qrcodeService.js";
import path from "path";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// POST /v1/animals
router.post("/", authMiddleware, upload.single("photo"), async (req, res) => {
  const { name, species, status, approx_age, location } = req.body;
  const loc = location ? JSON.parse(location) : null;

  const photo_url = req.file ? `/uploads/${req.file.filename}` : null;
  const result = await pool.query(
    "INSERT INTO animals (name, species, status, approx_age, photo_url, created_by) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *",
    [name, species, status, approx_age, photo_url, req.user.id]
  );

  const animal = result.rows[0];
  const tag = await generateQR(animal.id);
  res.status(201).json({ success: true, data: { ...animal, qr_tag: tag } });
});

// GET /v1/animals
router.get("/", async (req, res) => {
  const result = await pool.query("SELECT * FROM animals ORDER BY created_at DESC");
  res.json({ success: true, data: result.rows });
});

// GET /v1/animals/:id
router.get("/:id", async (req, res) => {
  const result = await pool.query("SELECT * FROM animals WHERE id=$1", [req.params.id]);
  if (!result.rows.length) return res.status(404).json({ error: "Not found" });
  res.json({ success: true, data: result.rows[0] });
});

export default router;
