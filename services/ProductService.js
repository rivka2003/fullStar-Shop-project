import { Product } from "../models/Product.js";

export const findAllProductService = async () => {
  return await Product.find();
};

export const findProductByIdService = async (id) => {
  return await Product.findOne({ _id: id });
};

export const createProductService = async (productData) => {
  const newProduct = new Product(productData);
  return await newProduct.save();
};

export const updateProductService = async (id, updateData) => {
  return await Product.findByIdAndUpdate(id, updateData, { new: true });
};

export const deleteProductService = async (id) => {  
  return await Product.findByIdAndDelete(id);
};

export const resetProductsService = async (productsArray) => {
await Product.deleteMany({});
return Product.insertMany(productsArray);
};