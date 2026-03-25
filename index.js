import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import fs from "fs";
import path, { dirname } from "path";
import { fileURLToPath } from "url";

import { connectDB } from "./DB/db.js";
import { authenticateToken } from "./middlewares/authMiddleware.js";

import {
  findAllProductsController,
  findProductByIdController,
  createProductController,
  updateProductController,
  deleteProductController,
  resetProductsController,
} from "./controllers/Product.js";

import {
  getAllUsersController,
  getUserByIdController,
  createUserController,
  createManyUsersController,
  updateUserController,
  deleteUserController,
  deleteAllUsersController,
  loginController,
  changePasswordController,
} from "./controllers/User.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const FILE_PATH = path.join(__dirname, "products.json");
const CLIENT_DIST_PATH = path.join(__dirname, "client", "dist");
const CLIENT_INDEX_PATH = path.join(CLIENT_DIST_PATH, "index.html");
const hasClientBuild = fs.existsSync(CLIENT_INDEX_PATH);

/* ---------- Middlewares ---------- */

app.use(cors());
app.use(express.json());

if (hasClientBuild) {
  app.use(express.static(CLIENT_DIST_PATH));
}

/* ---------- Helper ---------- */

function readProductsFromFile() {
  const data = fs.readFileSync(FILE_PATH, "utf-8");
  return JSON.parse(data);
}

/* ---------- Products Routes ---------- */

app.get("/api/products", findAllProductsController);
app.get("/api/products/:id", findProductByIdController);
app.post("/api/products", createProductController);
app.put("/api/products/:id", updateProductController);
app.delete("/api/products/:id", deleteProductController);
app.post("/api/resetProducts", resetProductsController);

/* ---------- Users Routes ---------- */

app.post("/api/users", createUserController);
app.post("/api/users/bulk", createManyUsersController);
app.post("/api/users/login", loginController);

app.get("/api/users", authenticateToken, getAllUsersController);
app.get("/api/users/:id", authenticateToken, getUserByIdController);
app.put("/api/users/:id", authenticateToken, updateUserController);
app.delete("/api/users/:id", authenticateToken, deleteUserController);
app.delete("/api/users", authenticateToken, deleteAllUsersController);
app.post(
  "/api/users/:id/changePassword",
  authenticateToken,
  changePasswordController
);

/* ---------- React Fallback ---------- */
// app.use((req, res) => {
//   res.sendFile(path.join(__dirname, "client", "dist", "index.html"));
// });

if (hasClientBuild) {
  app.get(/.*/, (req, res) => {
    res.sendFile(CLIENT_INDEX_PATH);
  });
}

/* ---------- Server ---------- */

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
