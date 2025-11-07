import Product from "./Product";
import { getProductByCategorySlug, getProducts } from "../../utils/api";
import { useEffect, useState } from "react";

const ProductList = ({ col, categorySlug = "" }) => {
  const [productList, getProductList] = useState([]);
  const [ListLenght, setListLenght] = useState(12);

  useEffect(() => {
    const fetchProductList = async () => {
      if (categorySlug === "") {
        const data = await getProducts();
        getProductList(data.products);
      } else {
        const data = await getProductByCategorySlug(categorySlug);
        getProductList(data.products);
      }
      
    };

    fetchProductList();
  }, [categorySlug]);

  return (
    <>
      <div className="block width-full">
        <div
          className={`grid gap-4 ${col === 4 ? "grid-cols-4" : "grid-cols-6"}`}
        >
          {productList?.slice(0, ListLenght).map((productItem) => (
            <Product key={productItem.id} product={productItem} />
          ))}
        </div>
      </div>

      {ListLenght < productList.length && (
        <div className="flex justify-center mt-5">
          <button
            type="button"
            onClick={() => setListLenght(ListLenght + 12)}
            className="text-white bg-blue-700 hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2"
          >
            Xem thêm
          </button>
        </div>
      )}
    </>
  );
};

export default ProductList;
