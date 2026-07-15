const express = require("express");
const router = express.Router();
const orderSchema = require("../schemas/orderJoi");
const Order = require("../models/orderMongo");
const Customer = require("../models/customerMongo");
const MenuItem = require("../models/menuItemMongo");

router.get("/", async (req, res) => {
  try {
    const orders = await Order.find();
    //     orders.forEach((order) => {
    //         if (order.customerId === await Customer.findOne({ _id: req.body.customerId }) && order.itemId === await MenuItem.findOne({ _id: req.body.itemId })) {
    //             res.status(400).json({ message: "Order already exists for this customer and menu item" });
    //         }
    //   });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  const { error } = orderSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  try {
    // const customerExists = await Customer.findOne({ _id: req.body.customerId });
    // if (!customerExists) {
    //   return res.status(400).json({ message: "Customer does not exist" });
    // }
    // const menuItemExists = await MenuItem.findOne({ _id: req.body.itemId });
    // if (!menuItemExists) {
    //   return res.status(400).json({ message: "Menu item does not exist" });
    // }
    const newOrder = new Order(req.body);
    await newOrder.save();
    res.status(201).json(newOrder);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

router.put("/:_id", async (req, res) => {
  const { error } = orderSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  try {
    const updatedOrder = await Order.updateOne(
      { _id: req.params._id },
      req.body,
      { new: true },
    );
    if (updatedOrder.matchedCount === 0) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

router.delete("/:_id", async (req, res) => {
  try {
    const deletedOrder = await Order.deleteOne({ _id: req.params._id });
    if (deletedOrder.deletedCount === 0) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.json(deletedOrder);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;
