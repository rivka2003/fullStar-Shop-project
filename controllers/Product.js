import fs from "fs";
import path from "path";
import {
  createProductService,
  deleteProductService,
  findAllProductService,
  findProductByIdService,
  resetProductsService,
  updateProductService,
} from "../services/ProductService.js";

const FILE_PATH = path.resolve(process.cwd(), "products.json");

export const findAllProductsController = async (req, res) => {
  try {
    const products = await findAllProductService();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const findProductByIdController = async (req, res) => {
  try {
    const product = await findProductByIdService(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (err) {
    res.status(400).json({ message: "Invalid ID" });
  }
};


export const createProductController = async (req, res) => {
  try {
    const { title, price } = req.body;

    if (!title || !price) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const product = await createProductService(req.body);

    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const updateProductController = async (req, res) => {
  try {
    const updated = await updateProductService(req.params.id, req.body);

    if (!updated) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: "Invalid ID" });
  }
};

export const deleteProductController = async (req, res) => { 
  try {
    const deleted = await deleteProductService(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(deleted);
  } catch (err) {
    res.status(400).json({ message: "Invalid ID" });
  }
}

export const resetProductsController = async (req, res) => {
  try {
    const data = fs.readFileSync(FILE_PATH, "utf-8");
    const products = JSON.parse(data);

    const inserted = await resetProductsService(products);

    res.json({
      message: "Products reset successfully",
      count: inserted.length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};