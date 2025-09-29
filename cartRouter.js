import express from "express";


export const cartRouter = express.Router();

// 📦 Получить корзину (пока просто массив для примера)
let cart = [];

cartRouter.get("/", (req, res) => {
  res.json(cart);
});

cartRouter.post("/", (req, res) => {
  const { productId } = req.body;
  if (!productId) {
    return res.status(400).json({ error: "productId is required" });
  }
  cart.push(productId);
  res.json({ success: true, cart });
});

cartRouter.delete("/:id", (req, res) => {
  const { id } = req.params;
  cart = cart.filter((item) => item !== id);
  res.json({ success: true, cart });
});
