import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes";
import taskRoutes from "./routes/task.routes";

dotenv.config();

const app = express();

/* Proper CORS Configuration */
app.use(
  cors({
    origin: "http://localhost:3000", // frontend URL
    credentials: true,               // allow cookies
  })
);

/* Middlewares */
app.use(express.json());
app.use(cookieParser());

/*  Routes */
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

/*  Health check route (optional but useful) */
app.get("/", (_req, res) => {
  res.send("API is running");
});

/*  Start server */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
