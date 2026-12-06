import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.js";

const port = process.env.PORT;
const app = express();
app.use(
  cors({
    origin: "http://localhost:5173", // הפורט של Vite/React אצלך
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(express.json());

app.use("/api/auth", authRoutes);

app.listen(port, () => console.log(`Mock Auth Server running on ${port}`));
