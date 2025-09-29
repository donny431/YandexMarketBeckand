import express from "express";
import cors from "cors";
import { productsRouter } from "./products/productRoute.js";
import { cartRouter } from "./cartRouter.js";
import { favoriteRouter } from "./favoriteRouter.js";
import { connectDB } from "./utils/connectDB.js";
import { authRouter } from "./auth/auth.Route.js";
import { usersRouter } from "./users/users.Route.js";
import { categoriesRouter } from "./categories/categoriesRoute.js"; // ✅ добавил

const app = express();
app.use(cors());
app.use(express.json());

// Подключение к БД
connectDB();

// Роуты
app.use("/api/products", productsRouter);
app.use("/api/cart", cartRouter);
app.use("/api/favorites", favoriteRouter);
app.use("/api/auth", authRouter);
app.use("/api/users", usersRouter);
app.use("/api/categories", categoriesRouter); // ✅ теперь работает

const PORT = 4200;
app.listen(PORT, () => {
  console.log(`🚀 Сервер работает на http://localhost:${PORT}`);
});
