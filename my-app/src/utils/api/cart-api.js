import axios from "axios";

export async function getCart() {
  try {
    const res = await axios.get("https://dummyjson.com/carts/2");
    return res.data;
  } catch (err) {
    console.error("Lỗi khi fetch categories:", err);
    throw err;
  }
}


export const addToCart = async ( productId, quantity = 1) => {
  try {
    const res = await axios.post("https://dummyjson.com/carts/add", {
      userId: 2,
      products: [
        {
          id: productId,
          quantity: quantity,
        },{
          id: 2,
          quantity: 5,
        },
      ],
    });

    return res.data; // trả về dữ liệu giỏ hàng sau khi thêm
  } catch (err) {
    console.error("Error adding to cart:", err);
    throw err;
  }
};

