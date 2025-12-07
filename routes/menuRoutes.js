const express = require("express");
const router = express.Router();
const multer = require("multer");
const Menu = require("../models/menuModel");
const path = require("path");

// Storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

const parseBool = (val) => {
  if (typeof val === "boolean") return val;
  if (typeof val === "string")
    return ["true", "on", "1", "yes"].includes(val.toLowerCase());
  return false;
};

// POST /menu  ➜ Add new item
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const newItem = new Menu({
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      prepTime: req.body.prepTime,
      availability: parseBool(req.body.available),
      featured: parseBool(req.body.featured),
      image: req.file ? `/uploads/${req.file.filename}` : "",
    });

    await newItem.save();
    res.json(newItem);
  } catch (err) {
    console.error("❌ Error saving menu item:", err);
    res.status(500).json({ error: err.message });
  }
});


router.get('/available', async (req,res) => {
  try{
    const availableMenus = await Menu.find({availability:true});
    res.status(200).json(availableMenus);
  }catch(err){
    res.status(500).json({error: err.message});
  }
});

// GET /menu ➜ Get all menu items
router.get("/", async (req, res) => {
  try {
    const items = await Menu.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /menu/:id ➜ Update item
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const updatedData = {
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      prepTime: req.body.prepTime,
      availability: parseBool(req.body.available),
      featured: parseBool(req.body.featured),
    };

    if (req.file) updatedData.image = `/uploads/${req.file.filename}`;

    const updated = await Menu.findByIdAndUpdate(req.params.id, updatedData, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /menu/:id ➜ Delete item
router.delete("/:id", async (req, res) => {
  try {
    await Menu.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
