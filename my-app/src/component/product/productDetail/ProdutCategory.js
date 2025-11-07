import { useEffect, useState } from "react";
import Breadcrumb from "../../layout/breadcrumb";
import { getProductDetail, addToCart } from "../../../utils/api";
import { useParams } from "react-router-dom";

import "./ProdutCategory.css";

export default function Detail() {
  const [productDetail, setproductDetail] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [currentImg, setCurrentImg] = useState(0);
  const { id } = useParams();

  useEffect(() => {
    const fetchProductDetail = async () => {
      const product = await getProductDetail(id);
      setproductDetail(product);
    };

    fetchProductDetail();
  }, []);

  // Giảm số lượng (tối thiểu 1)
  const decrease = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  // Tăng số lượng
  const increase = () => {
    setQuantity((prev) => prev + 1);
  };

  // Nhập số lượng trực tiếp
  const handleChange = (e) => {
    let value = parseInt(e.target.value, 10);
    if (isNaN(value) || value < 1) value = 1; // không cho nhỏ hơn 1
    setQuantity(value);
  };

  const handleAddToCart = async (productId, quantity) => {
    try {
      const data = await addToCart(productId, quantity);
      console.log(quantity);
      
      console.log("Sản phẩm được thêm vào giỏ hàng:", data);
      alert("Đã thêm " + quantity + " " + productDetail.title + " vào giỏ hàng!");
    } catch (error) {
      alert("Thêm giỏ hàng thất bại!");
      console.error("Lỗi khi thêm sản phẩm vào giỏ hàng:", error);
      
    }
  };

  return (
    <>
      {/* "/" + productDetail?.category?.slug */}
      <Breadcrumb
        items={[
          { label: "Vendor", href: "/" },
          {
            label: productDetail?.category || "Danh mục",
            href: "/" + productDetail?.category,
          },
          { label: productDetail?.title || "Sản phẩm" },
        ]}
      />

      <div className="container pt-5">
        <div className="grid grid-cols-10 gap-8 bg-white p-5">
          <div className="col-span-4">
            <div className="border">
              {productDetail.images && productDetail.images.length > 0 && (
                <img
                  src={productDetail.images[currentImg]}
                  alt={productDetail.title}
                />
              )}
            </div>

            <div className="flex overflow-x-auto gap-2 pointer">
              {productDetail?.images?.map((image, key) => (
                <div
                  onClick={() => setCurrentImg(key)}
                  className="w-25 border mt-4"
                >
                  <img className="img-custom" src={image} alt="" />
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-6">
            <div className="flex flex-col">
              <h1 className="text-4xl leading-snug font-bold">
                {productDetail.title}
              </h1>

              {/* Đánh giá */}
              <div className="flex items-center mt-2">
                <svg
                  className="w-4 h-4 text-yellow-300"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 22 20"
                >
                  <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                </svg>
                <p className="ms-2 text-sm font-bold text-gray-900 dark:text-white">
                  4.95
                </p>
                <span className="w-1 h-1 mx-1.5 bg-gray-500 rounded-full dark:bg-gray-400"></span>
                <a
                  href="#"
                  className="text-sm font-medium text-gray-900 underline hover:no-underline dark:text-white"
                >
                  3 Đánh giá
                </a>
              </div>

              {/* Tên sản phẩm */}
              <div className="text-4xl bg-gray-200 p-4 font-bold mt-4">
                {productDetail.price && (
                  <>
                    {/* Giá khuyến mãi */}
                    <span className="price text-red-500">
                      {(productDetail.price * 0.7).toFixed(2)}
                    </span>

                    {/* Giá gốc */}
                    <span className="ms-4 price discount-price text-xl line-through text-gray-600">
                      {productDetail.price}
                    </span>
                  </>
                )}
              </div>

              {/* Mô tả */}
              <div className="flex mt-5">
                <div className="left-custom">Mô tả:</div>
                <div className="right-custom">{productDetail.description}</div>
              </div>

              {/* Số lượng */}
              <div className="flex items-center mt-5">
                <div className="left-custom">Số lượng:</div>

                <div className="right-custom">
                  <div
                    className="inline-flex rounded-md shadow-xs"
                    role="group"
                  >
                    <button
                      type="button"
                      className="px-4 pt-1 pb-2 text-xl font-medium text-gray-900 bg-white border border-gray-200 rounded-s-lg hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700 dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:text-white dark:hover:bg-gray-700 dark:focus:ring-blue-500 dark:focus:text-white"
                      onClick={() => decrease()}
                    >
                      -
                    </button>
                    <input
                      className="px-4 pt-1 pb-1 w-25 text-center text-md font-medium text-gray-900 bg-white border border-gray-200"
                      type="text"
                      value={quantity}
                      onChange={handleChange}
                    />
                    <button
                      type="button"
                      onClick={() => increase()}
                      className="px-4 pt-1 pb-2 text-xl font-medium text-gray-900 bg-white border border-gray-200 rounded-e-lg hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700 dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:text-white dark:hover:bg-gray-700 dark:focus:ring-blue-500 dark:focus:text-white"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Cart */}
              <div className="flex items-center mt-5">
                <button
                  onClick={() =>
                    handleAddToCart(productDetail.id, quantity)
                  }
                  type="button"
                  className="font-bold text-cyan-500 hover:text-white border border-cyan-500 hover:bg-cyan-800 focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
                >
                  Thêm vào giỏ hàng
                </button>
                <button
                  type="button"
                  className="focus:outline-none text-white bg-red-500 hover:bg-red-700 focus:ring-4 focus:ring-red-300 font-bold rounded-lg text-sm px-5 py-2.5 me-2 mb-2 "
                >
                  Mua ngay
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
