import express from "express";
import multer from "multer";
import path from "path";
import { Observation, Plant } from "../models/index.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import fs from "fs";
import cloudinary from "../services/cloudinary.js";
const router = express.Router();

const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + "-" + Math.round(Math.random()*1e9) + path.extname(file.originalname);
    cb(null, unique);
  }
});
const upload = multer({ storage });

// create observation (student or teacher)
router.post("/", authMiddleware(), upload.single("photo"), async (req, res) => {
  try {
    const { plantId, date, notes, numericValue } = req.body;
    // ensure plant exists
    const plant = await Plant.findByPk(plantId);
    if (!plant) return res.status(400).json({ message: "Plant not found" });

    // enforce: students can only add observations for their assigned plants
    if (req.user.role === "student" && plant.assignedToId !== req.user.id) {
      return res.status(403).json({ message: "You are not assigned this plant" });
    }

    const obs = await Observation.create({
      plantId,
      observerId: req.user.id,
      date,
      notes,
      numericValue: numericValue ? parseFloat(numericValue) : null,
      photoPath: req.file ? `/uploads/${req.file.filename}` : null
    });
    res.json(obs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// list observations (admin/teacher can see all; student sees own assigned)
router.get("/", authMiddleware(), async (req, res) => {
  const where = {};
  if (req.user.role === "student") {
    // get observations for plants assigned to student
    const obs = await Observation.findAll({ where: { observerId: req.user.id }});
    return res.json(obs);
  }
  const obs = await Observation.findAll();
  res.json(obs);
});

// get observations for a plant (trends)
router.get("/plant/:plantId", authMiddleware(), async (req, res) => {
  const { plantId } = req.params;
  const obs = await Observation.findAll({ where: { plantId }, order: [["date","ASC"]] });
  res.json(obs);
});

export default router;
