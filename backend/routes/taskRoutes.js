import express from "express";
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} from "../controllers/taskController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// 🧩 All routes are protected
router.route("/")
  .post(protect, createTask)   // Create new task
  .get(protect, getTasks);     // Get all tasks

router.route("/:id")
  .put(protect, updateTask)    // Update task
  .delete(protect, deleteTask); // Delete task

export default router;
