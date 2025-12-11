// src/services/products.js
import { getData, setData } from "./api";
import baseProducts from "../data/products.json";

export const getProducts = async () => {
  const data = getData("products");
  const list = Array.isArray(data) ? data : baseProducts;
  return list;
};

export const addProduct = async (product) => {
  const data = getData("products");
  const list = Array.isArray(data) ? data : baseProducts.slice(); // کپی
  const newProduct = { id: Date.now().toString(), ...product };
  list.push(newProduct);
  setData("products", list);
  return newProduct;
};

export const updateProduct = async (id, updated) => {
  const data = getData("products");
  const list = Array.isArray(data) ? data : baseProducts.slice();
  const idx = list.findIndex((p) => p.id === id);
  if (idx === -1) throw new Error("Product not found");
  list[idx] = { ...list[idx], ...updated };
  setData("products", list);
  return list[idx];
};

export const deleteProduct = async (id) => {
  const data = getData("products");
  const list = Array.isArray(data) ? data : baseProducts.slice();
  const next = list.filter((p) => p.id !== id);
  setData("products", next);
  return true;
};
