const express = require("express");
const app = express();
const PORT = 3000;
const customersRouter = require("./routes/customers");
const menuItemsRouter = require("./routes/menuItems");
const ordersRouter = require("./routes/orders");
const mongoose = require("mongoose");

mongoose
  .connect("mongodb://localhost:27017/coffeeShop")
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1);
  });

app.use(express.json());

app.use("/customers", customersRouter);
app.use("/menuitems", menuItemsRouter);
app.use("/orders", ordersRouter);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
