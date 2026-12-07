
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import apiRoutes from "./routes/api.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json({
  limit: "50kb"
}));

app.get("/", (req, res) => {
  res.send("SkillProof API is running.");
});

app.use("/api", apiRoutes);

app.listen(PORT, () => {
  console.log("--------------------------------------");
  console.log("SkillProof API v3.1.0");
  console.log(`Server: http://localhost:${PORT}`);
  console.log("AI: Qwen2.5-Coder 1.5B via Ollama");
  console.log("Blockchain: Local Ethereum");
  console.log("--------------------------------------");
});
