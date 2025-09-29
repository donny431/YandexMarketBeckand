import express from "express";
import {
  createUsers,
  deleteUser,
  getAllUsers,
  makeAdmin,
  updateUser,
} from "./usersController.js";

export const usersRouter = express.Router(); 


usersRouter.get("/", getAllUsers);


usersRouter.post("/", createUsers);


usersRouter.patch("/:id", updateUser);


usersRouter.delete("/:id", deleteUser);

usersRouter.patch("/:id/make-admin", makeAdmin);  
