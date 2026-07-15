const express = require("express");

const router = express.Router();
const customerSchema = require("../schemas/customerJoi");
const Customer = require("../models/customerMongo");

router.get("/", async (req, res) => {
  try {
    const customers = await Customer.find();
    res.json(customers);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  const { error } = customerSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  try {
    const newCustomer = new Customer(req.body);
    await newCustomer.save();
    res.status(201).json(newCustomer);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

router.put("/:_id", async (req, res) => {
  const { error } = customerSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  try {
    const updatedCustomer = await Customer.updateOne(
      { _id: req.params._id },
      req.body,
      { new: true },
    );
    if (updatedCustomer.matchedCount === 0) {
      return res.status(404).json({ message: "Customer not found" });
    }
    res.json(updatedCustomer);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

router.delete("/:_id", async (req, res) => {
  try {
    const deletedCustomer = await Customer.deleteOne({ _id: req.params._id });
    if (deletedCustomer.deletedCount === 0) {
      return res.status(404).json({ message: "Customer not found" });
    }
    res.json(deletedCustomer);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;
