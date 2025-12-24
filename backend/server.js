const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

let expenses = [];

app.get("/api/expenses", (req, res) => {
  res.json(expenses);
});

app.post("/api/expenses", (req, res) => {
  const newExpense = {
    id: Date.now().toString(),
    title: req.body.title,
    amount: req.body.amount
  };
  expenses.push(newExpense);
  res.status(201).json(newExpense);
});

app.delete("/api/expenses/:id", (req, res) => {
  expenses = expenses.filter(e => e.id !== req.params.id);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
