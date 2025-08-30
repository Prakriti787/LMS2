import express from "express";
import { getBooks, addBook } from "../controller/BookController.js";
import { authorize } from "../middleware/authorize.js";

const router = express.Router();

// Get all books
router.get("/", getBooks);

// Add book (Admin only)
router.post("/", authorize("admin"), addBook);

export default router;
