const express = require("express");
const multer = require("multer");
const path = require("path");

const Complaint = require("../models/complaint");
const auth = require("../middleware/auth");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads"));
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname.replace(/\s+/g, "-")}`;
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "image/webp", "image/jpg"];
    cb(null, allowed.includes(file.mimetype));
  },
});

// Create Complaint

router.post("/report", auth, upload.single("image"), async (req, res) => {
  try {
    const { title, description, category, location } = req.body;

    const complaint = new Complaint({
      title,
      description,
      category,
      location,
      imageUrl: req.file ? `/uploads/${req.file.filename}` : null,
      user: req.userId,
    });

    await complaint.save();
    res.status(201).json(complaint);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all complaints for current user

router.get("/", auth, async (req, res) => {
  try {
    const complaints = await Complaint.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get complaint by id

router.get("/:id", auth, async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ error: "Complaint not found" });
    }
    if (complaint.user.toString() !== req.userId) {
      return res.status(403).json({ error: "Forbidden" });
    }
    res.json(complaint);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete complaint

router.delete("/:id", auth, async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ error: "Complaint not found" });
    }
    if (complaint.user.toString() !== req.userId) {
      return res.status(403).json({ error: "Forbidden" });
    }
    await Complaint.findByIdAndDelete(req.params.id);
    res.json({ message: "Complaint deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;