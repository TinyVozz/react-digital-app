import CategoryList from "../../component/category/CategoryList";
import ProductList from "../../component/product/ProductList";

export default function Home() {
  return (
    <>
      {/* Doanh mục sản phẩm */}
      <div className="container pt-5">
        <CategoryList />
      </div>

      {/* Sản phẩm Hot */}
      <section className="container pt-5">
        <div className="py-5">
          <h4 className="text-2xl text-center mb-4">Sản phẩm Hot</h4>

          <ProductList/>
        </div>
      </section>
    </>
  );
}
