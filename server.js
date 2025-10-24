import express from "express";
import cors from "cors";
import { MongoClient } from "mongodb";
import dotenv from "dotenv";
import fs from "fs";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Load local JSON files (optional fallback)
const loadJSON = (path) => JSON.parse(fs.readFileSync(path, "utf-8"));

// MongoDB Atlas connection
const uri = process.env.MONGO_URI;
const client = new MongoClient(uri);
let db;

async function connectDB() {
  try {
    await client.connect();
    db = client.db("foodstalls"); // Replace with your DB name in Atlas
    console.log("Connected to MongoDB Atlas: foodstallDB");
  } catch (err) {
    console.error(" Failed to connect MongoDB:", err);
  }
}

// Connect DB at startup
connectDB();

// Basic route
app.get("/", (req, res) => {
  res.send("Foodstall Backend Running!");
});

// Example route to get all users from Atlas
app.get("/users", async (req, res) => {
  try {
    const users = await db.collection("users").find().toArray();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Cannot fetch users" });
  }
});

// Optional: fallback from local JSON
app.get("/users-local", (req, res) => {
  const users = loadJSON("./users.json");
  res.json(users);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
