// utils/api/categories-api.js
import axios from "axios";


export async function getProducts() {
  try {
    const res = await axios.get("https://dummyjson.com/products");
    return res.data;
  } catch (err) {
    console.error("Lỗi khi fetch categories:", err);
    throw err;
  }
}

export async function getProductDetail(id) {
  try {
    const res = await axios.get(`https://dummyjson.com/products/${id}`);
    return res.data;
  } catch (err) {
    console.error("Lỗi khi fetch categories:", err);
    throw err;
  }
}

