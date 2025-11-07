import { useEffect, useState } from "react";
import "./cart.css";
import { getCart } from "../../utils/api/cart-api";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);

  // Tính lại tổng tiền mỗi khi cart thay đổi
  useEffect(() => {
    let ans = 0;
    cart.forEach((item) => (ans += item.quantity * item.price));
    setTotalPrice(ans);
  }, [cart]);

  useEffect(() => {
    const fetchCart = async () => {
      const cart = await getCart();
      setCart(cart.products);
    };

    fetchCart();
  }, []);

  // Giảm số lượng
  const decrease = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item
      )
    );
  };

  // Tăng số lượng
  const increase = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // Nhập trực tiếp
  const handleChange = (e, id) => {
    let value = parseInt(e.target.value, 10);
    if (isNaN(value) || value < 1) value = 1;

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: value } : item
      )
    );
  };

  return (
    <>
      <div className="container pt-5">
        <div class="grid grid-cols-8 gap-4">
          <div class="col-span-6">
            {/* Items */}
            <div className="bg-white rounded-lg mt-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-7 p-4 px-5 border-b"
                >
                  <div class="col-span-4 pe-10">
                    <div class="flex items-center pe-10">
                      <input
                        id="teal-checkbox"
                        className="border border-black bg-gray-200"
                        type="checkbox"
                        name=""
                      />
                      <div className="flex gap-1 items-center flex-grow ms-4">
                        <div class="img-container">
                          <img src={item.thumbnail} alt={item.title} />
                        </div>
                        <span className="ps-3 font-semibold self-start">
                          {item.title}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div class="col-span-1 flex">
                    <div class="flex flex-col gap-2">
                      <span className="font-semibold">Đơn giá</span>
                      <span class="price self-center text-red-500">
                        {item.price.toFixed(2)}
                      </span>
                    </div>
                  </div>
                  <div className="col-span-1 flex">
                    <div className="flex flex-col gap-2">
                      <span className="font-semibold">Số lượng</span>

                      <div
                        style={{ marginLeft: "-15px" }}
                        className="inline-flex rounded-md shadow-xs"
                        role="group"
                      >
                        <button
                          type="button"
                          onClick={() => decrease(item.id)}
                          className="px-2 text-xl font-medium border"
                        >
                          -
                        </button>
                        <input
                          style={{ width: "40px" }}
                          className="p-1 text-center text-sm font-medium border"
                          type="text"
                          value={item.quantity}
                          onChange={(e) => handleChange(e, item.id)}
                          min="1"
                        />
                        <button
                          type="button"
                          onClick={() => increase(item.id)}
                          className="px-2 text-md font-medium border"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="col-span-1">
                    <div className="flex flex-col gap-2 items-start">
                      <span className="font-semibold">Thành tiền</span>
                      <span className="price text-red-500">
                        {(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div class="col-span-2">
            <div className="bg-white rounded-lg mt-4">
              <div class="p-4">
                <div class="flex justify-between">
                  <span class="font-semibold">Tổng tiền hàng</span>
                  <span class="price text-red-500">{totalPrice.toFixed(2)}</span>
                </div>

                <button class="mt-4 w-full py-2 bg-blue-500 text-white rounded-lg">
                  Thanh toán
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
