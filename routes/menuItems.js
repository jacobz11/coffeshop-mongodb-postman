const express = require("express");
const router = express.Router();
const menuItemSchema = require("../schemas/menuItemsJoi");
const MenuItem = require("../models/menuItemMongo");

router.get("/", async (req, res) => {
  try {
    const menuItems = await MenuItem.find();
    res.json(menuItems);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  const { error } = menuItemSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  try {
    const newMenuItem = new MenuItem(req.body);
    await newMenuItem.save();
    res.status(201).json(newMenuItem);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

router.put("/:_id", async (req, res) => {
  const { error } = menuItemSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  try {
    const updatedMenuItem = await MenuItem.updateOne(
      { _id: req.params._id },
      req.body,
      { new: true },
    );
    if (updatedMenuItem.matchedCount === 0) {
      return res.status(404).json({ message: "Menu item not found" });
    }
    res.json(updatedMenuItem);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

router.delete("/:_id", async (req, res) => {
  try {
    const deletedMenuItem = await MenuItem.deleteOne({ _id: req.params._id });
    if (deletedMenuItem.deletedCount === 0) {
      return res.status(404).json({ message: "Menu item not found" });
    }
    res.json(deletedMenuItem);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;
