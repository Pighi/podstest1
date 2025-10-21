import express from "express";
import { Plant } from "../models/index.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
const router = express.Router();

// create plant (teacher/admin)
router.post("/", authMiddleware(["admin","teacher"]), async (req, res) => {
  try {
    const { commonName, species, notes, assignedToId } = req.body;
    const plant = await Plant.create({ commonName, species, notes, assignedToId: assignedToId || null });
    res.json(plant);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// list all plants (admin/teacher) or assigned to student (student only)
router.get("/", authMiddleware(), async (req, res) => {
  if (req.user.role === "student") {
    const plants = await Plant.findAll({ where: { assignedToId: req.user.id }});
    return res.json(plants);
  } else {
    const plants = await Plant.findAll();
    return res.json(plants);
  }
});

// assign plant to student (teacher/admin)
router.put("/:id/assign", authMiddleware(["admin","teacher"]), async (req, res) => {
  try {
    const plant = await Plant.findByPk(req.params.id);
    if (!plant) return res.status(404).json({ message: "Plant not found" });
    plant.assignedToId = req.body.assignedToId || null;
    await plant.save();
    res.json(plant);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
