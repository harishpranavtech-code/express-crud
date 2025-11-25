import "dotenv/config";
import express from "express";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

let coffeedata = [];
let nextId = 1;

// Add coffee
app.post("/coffee", (req, res) => {
  const { name, price } = req.body;

  const newCoffee = {
    id: nextId++,
    name,
    price,
  };

  coffeedata.push(newCoffee);
  res.status(201).json(newCoffee);
});

// Get all coffee
app.get("/coffee", (req, res) => {
  res.status(200).json(coffeedata);
});

// Get coffee by ID
app.get("/coffee/:id", (req, res) => {
  const coffee = coffeedata.find(
    (coffee) => coffee.id === parseInt(req.params.id)
  );

  if (!coffee) {
    return res.status(404).send("Coffee not found");
  }

  res.status(200).json(coffee);
});

// Update coffee
app.put("/coffee/:id", (req, res) => {
  const coffee = coffeedata.find(
    (coffee) => coffee.id === parseInt(req.params.id)
  );

  if (!coffee) {
    return res.status(404).send("Coffee not found");
  }

  const { name, price } = req.body;

  coffee.name = name;
  coffee.price = price;

  res.status(200).json(coffee);
});

// Delete coffee
app.delete("/coffee/:id", (req, res) => {
  const coffeeIndex = coffeedata.findIndex(
    (coffee) => coffee.id === parseInt(req.params.id)
  );

  if (coffeeIndex === -1) {
    return res.status(404).send("Coffee not found");
  }

  coffeedata.splice(coffeeIndex, 1);

  res.status(200).json({
    message: "Coffee deleted successfully",
    data: coffeedata,
  });
});

// Start server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
