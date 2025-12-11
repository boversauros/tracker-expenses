import express from "express";
import { EXPENSES } from "./src/data.js";

const app = express();
const port = 3000;

app.use(express.json());

// EXPENSES ROUTES

// get all expenses
app.get("/", (_, res) => {
  res.json({ data: EXPENSES });
});

// get expense by id
app.get("/expense/:id", (req, res) => {
  const expenseId = req.params.id;
  console.log("here");
  const expense = EXPENSES.find((e) => e.id === parseInt(expenseId));
  if (!expense) {
    res.status(404).send({
      error: "Expense not found",
      message: `No expense with id ${expenseId}`,
    });
  }

  res.json({ data: expense });
});

// create new expense
app.post("/expense", (req, res) => {
  const { description, amount, category_id, date } = req.body;

  if (!description || !amount || !category_id || !date) {
    return res.status(400).send({
      error: "missing fields",
      message:
        "All fields (description, amount, category_id, date) are required",
    });
  }

  const newExpense = {
    id: EXPENSES.length + 1,
    user_id: 1,
    description,
    amount,
    category_id,
    date,
  };

  EXPENSES.push(newExpense);

  res.status(201).json({ data: newExpense });
});

// update expense by id
app.put("/expense/:id", (req, res) => {
  const expenseId = req.params.id;
  const expense = EXPENSES.find((e) => e.id === parseInt(expenseId));

  if (!expense) {
    return res.status(404).send({ error: "Expense not found" });
  }

  const { description, amount, category_id, date } = req.body;

  if (!description && !amount && !category_id && !date) {
    return res
      .status(400)
      .send({ error: "At least one field is required to update" });
  }

  expense.description = description || expense.description;
  expense.amount = amount || expense.amount;
  expense.category_id = category_id || expense.category_id;
  expense.date = date || expense.date;

  res.json({ data: expense });
});

// delete expense by id
app.delete("/expense/:id", (req, res) => {
  const expenseId = req.params.id;
  const expenseIndex = EXPENSES.findIndex((e) => e.id === parseInt(expenseId));

  if (expenseIndex === -1) {
    return res.status(404).send({ error: "Expense not found" });
  }

  EXPENSES.splice(expenseIndex, 1);

  res.sendStatus(204);
});

// get expenses by user id
app.get("/expenses/user/:userId", (req, res) => {
  const userId = req.params.userId;
  res.send(`Expenses for User ID: ${userId}`);
});

// get expenses by category id
app.get("/expenses/category/:categoryId", (req, res) => {
  const categoryId = req.params.categoryId;
  res.send(`Expenses for Category ID: ${categoryId}`);
});

// USER ROUTES

// get all the users
app.get("/users", (req, res) => {
  res.send("List of all users");
});

// create a new user
app.post("/user", (req, res) => {
  res.send("New user created");
});

// authenticate user
app.post("/user/authenticate", (req, res) => {
  res.send("User authenticated");
});

// delete user by id
app.delete("/user/:id", (req, res) => {
  const userId = req.params.id;
  res.send(`User with ID: ${userId} deleted`);
});

app.listen(port, () => {
  console.log(`listening on port ${port}`);
});
