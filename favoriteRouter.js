import express from "express";

export const favoriteRouter = express.Router();

// ❤️ Список избранного
let favorite = [];

favoriteRouter.get("/", (req, res) => {
  res.json(favorite);
});

favoriteRouter.post("/", (req, res) => {
  const { productId } = req.body;
  if (!productId) {
    return res.status(400).json({ error: "productId is required" });
  }
  favorite.push(productId);
  res.json({ success: true, favorite });
});

favoriteRouter.delete("/:id", (req, res) => {
  const { id } = req.params;
  favorite = favorite.filter((item) => item !== id);
  res.json({ success: true, favorite });
});

