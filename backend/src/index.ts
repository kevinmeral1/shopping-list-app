import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import itemsRouter from "./routes/items";
import { connectDB } from "./db";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/items", itemsRouter);

app.listen(4000, () =>
  console.log("Server läuft auf http://localhost:4000")
);
