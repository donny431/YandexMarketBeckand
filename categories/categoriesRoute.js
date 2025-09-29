import express from "express";
import {
  createCategory,
  deleteCategory,
  getAllCategories,
  updateCategory,
} from "./categoriesController.js";

export const categoriesRouter = express.Router();

categoriesRouter.get("/", getAllCategories);
categoriesRouter.post("/", createCategory);
categoriesRouter.patch("/:id", updateCategory);
categoriesRouter.delete("/:id", deleteCategory);
