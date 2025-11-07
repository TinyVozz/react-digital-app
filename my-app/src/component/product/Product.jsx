const Product = ({ product }) => {
  return (
    <a
      href={"/product/" + product.category + "/" + product.id}
      className="max-w-sm card-animate bg-white border border-gray-200 shadow-sm"
    >
      <img src={product.images[0]} alt={product.title} />

      <div className="p-3">
        <h5 className="text-2-line mb-2 text-sm font-semibold text-gray-900">
          {product.title}
        </h5>

        <div className="flex mt-5 justify-between items-center tracking-tight">
          <p className="price mb-0 text-lg font-normal text-red-500">
            {product.price}
          </p>

          <h5 className="text-sm">Đã bán 1k +</h5>
        </div>
      </div>
    </a>
  );
};

export default Product;
