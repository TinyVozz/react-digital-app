// utils/api/categories-api.js
import axios from "axios";

export async function getCategories() {
  try {
    const res = await axios.get("https://dummyjson.com/products/categories");
    return res.data;
  } catch (err) {
    console.error("Lỗi khi fetch categories:", err);
    throw err;
  }
}

export async function getCategory(slug) {
  try {
    const res = await axios.get(`https://dummyjson.com/products/category/${slug}`);
    return res.data;
  } catch (err) {
    console.error("Lỗi khi fetch categories:", err);
    throw err;
  }
}

export async function getProductByCategorySlug(slug) {
  try {
    const res = await axios.get(`https://dummyjson.com/products/category/${slug}`);
    return res.data;
  } catch (err) {
    console.error("Lỗi khi fetch categories:", err);
    throw err;
  }
}

