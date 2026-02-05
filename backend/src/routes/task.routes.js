const express = require("express");
const Task = require("../models/Task");
const auth = require("../middleware/auth");

const router = express.Router();

/**
 * CREATE TASK
 * POST /api/v1/tasks
 */
router.post("/", auth, async (req, res) => {
  const { title, description } = req.body;

  const task = await Task.create({
    title,
    description,
    createdBy: req.user.id,
  });

  res.status(201).json({
    message: "Task Created Successfully ✅",
    task,
  });
});

/**
 * GET MY TASKS
 * GET /api/v1/tasks
 */
router.get("/", auth, async (req, res) => {
  const tasks = await Task.find({ createdBy: req.user.id });
  res.json(tasks);
});

/**
 * ✅ UPDATE TASK
 * PUT /api/v1/tasks/:id
 */
router.put("/:id", auth, async (req, res) => {
  try {
    // 1. Find task by ID
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found ❌",
      });
    }

    // 2. Only owner can update
    if (task.createdBy.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You can update only your own task ❌",
      });
    }

    // 3. Update fields
    task.title = req.body.title || task.title;
    task.description = req.body.description || task.description;

    await task.save();

    res.status(200).json({
      message: "Task Updated Successfully ✅",
      task,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

/**
 * ✅ DELETE TASK
 * DELETE /api/v1/tasks/:id
 */
router.delete("/:id", auth, async (req, res) => {
  try {
    // 1. Find task by ID
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found ❌",
      });
    }

    // 2. Only owner OR admin can delete
    if (
      req.user.role !== "admin" &&
      task.createdBy.toString() !== req.user.id
    ) {
      return res.status(403).json({
        message: "You can delete only your own task ❌",
      });
    }

    // 3. Delete task
    await task.deleteOne();

    res.status(200).json({
      message: "Task Deleted Successfully ✅",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;

