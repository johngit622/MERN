import express from "express";
import notesRoutes from "./routes/v1/notesRoutes.js";
import connectDB from "./config/db.js"; // ✅ FIX HERE
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";
import cors from "cors";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());
app.use(rateLimiter);

app.use("/api/v1/notes", notesRoutes);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server started on PORT: ${PORT}`);
  });
});

//THIS IS A CONNECTION STING THAT I WILL USE

// mongodb+srv://jngituki_db_user:slS5BPvWRpRU3OlJ@cluster0.nplifha.mongodb.net/?appName=Cluster0
