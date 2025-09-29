
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { Users } from "../users/users.Model.js";

export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        status: "bad request",
        message: "Username and password are required",
      });
    }

    // 🔍 Проверяем, существует ли юзер
    const user = await Users.findOne({ username });
    if (!user) {
      return res.status(404).json({
        status: "not found",
        message: "User not found",
      });
    }

    // 🔑 Проверка пароля
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        status: "unauthorized",
        message: "Invalid password",
      });
    }

    // 🎟️ Генерация токена
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || "supersecret",
      { expiresIn: "7d" }
    );

    res.json({
      status: "success",
      token,
      role: user.role,
      user: {
        id: user._id,
        username: user.username,
        role: user.role,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: "error",
      message: "Server error",
    });
  }
};
