import express from "express";
import jwt from "jsonwebtoken";
import { Users } from "../users/users.Model.js";


export const authRouter = express.Router();

// Регистрация
authRouter.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "Имя и пароль обязательны" });
    }

    const existUser = await Users.findOne({ username });
    if (existUser) {
      return res.status(400).json({ message: "Такой пользователь уже есть" });
    }

    const newUser = await Users.create({ username, password });

    res.status(201).json({
      message: "Пользователь создан",
      user: {
        id: newUser._id,
        username: newUser.username,
        role: newUser.role,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Логин
authRouter.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await Users.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: "Неверный логин или пароль" });
    }

    const isPassValid = await user.correctPassword(password);
    if (!isPassValid) {
      return res.status(401).json({ message: "Неверный логин или пароль" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      "supersecret",
      { expiresIn: "7d" }
    );

    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});
