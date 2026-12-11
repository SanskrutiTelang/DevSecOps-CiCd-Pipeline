
const express = require("express");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// Temporary in-memory task storage
let tasks = [
  { id: 1, title: "Learn Docker", completed: false },
  { id: 2, title: "Build DevSecOps Pipeline", completed: false }
];

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to DevSecOps Task Manager!");
});

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    application: "DevSecOps Task Manager"
  });
});

// Get all tasks
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

// Create a task
app.post("/api/tasks", (req, res) => {
  const { title } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({
      error: "Task title is required"
    });
  }

  const task = {
    id: Date.now(),
    title: title.trim(),
    completed: false
  };

  tasks.push(task);
  res.status(201).json(task);
});

// Complete a task
app.patch("/api/tasks/:id", (req, res) => {
  const task = tasks.find(
    t => t.id === Number(req.params.id)
  );

  if (!task) {
    return res.status(404).json({
      error: "Task not found"
    });
  }

  task.completed = true;
  res.json(task);
});

// Delete a task
app.delete("/api/tasks/:id", (req, res) => {
  const previousLength = tasks.length;

  tasks = tasks.filter(
    t => t.id !== Number(req.params.id)
  );

  if (tasks.length === previousLength) {
    return res.status(404).json({
      error: "Task not found"
    });
  }

  res.json({ message: "Task deleted successfully" });
});

module.exports = app;

if (require.main === module) {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}
