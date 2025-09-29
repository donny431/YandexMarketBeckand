import Product from "./productModel.js";

// Получить все продукты
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().populate("category", "name");
    res.status(200).json(products);
  } catch (error) {
    console.error("❌ Ошибка в getAllProducts:", error); // <-- добавил лог
    res.status(500).json({ message: error.message });
  }
};

// Получить продукт по ID
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("category", "name");
    if (!product) {
      return res.status(404).json({ message: "Mahsulot topilmadi" });
    }
    res.status(200).json(product);
  } catch (error) {
    console.error("🔥 Ошибка в getProductById:", error);
    res.status(500).json({ message: error.message });
  }
};

// Создать продукт
export const createProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    const savedProduct = await product.save();
    const populatedProduct = await savedProduct.populate("category", "name");
    res.status(201).json(populatedProduct);
  } catch (error) {
    console.error("🔥 Ошибка в createProduct:", error);
    res.status(400).json({ message: error.message });
  }
};

// Обновить продукт
export const updateProduct = async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate("category", "name");

    if (!updatedProduct) {
      return res.status(404).json({ message: "Mahsulot topilmadi" });
    }
    res.status(200).json(updatedProduct);
  } catch (error) {
    console.error("🔥 Ошибка в updateProduct:", error);
    res.status(400).json({ message: error.message });
  }
};

// Удалить продукт
export const deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) {
      return res.status(404).json({ message: "Mahsulot topilmadi" });
    }
    res.status(200).json({ message: "Mahsulot o'chirildi" });
  } catch (error) {
    console.error("🔥 Ошибка в deleteProduct:", error);
    res.status(500).json({ message: error.message });
  }
};
