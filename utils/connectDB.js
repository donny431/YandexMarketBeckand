import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://donny:donny431@donny.phbtkro.mongodb.net/gw37?retryWrites=true&w=majority&appName=Donny"
    );
    console.log("✅ Connected to MongoDB successfully!");
  } catch (error) {
    console.error("❌ Error connecting to MongoDB:", error.message);
    process.exit(1); // останавливаем сервер, если нет подключения
  }
};
