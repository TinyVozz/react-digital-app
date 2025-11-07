import { useParams } from "react-router-dom";
import Breadcrumb from "../layout/breadcrumb";
import ProductList from "../product/ProductList";
import CategoryList from "./CategoryList";
import { getCategory } from "../../utils/api";
import { useEffect, useState } from "react";

export default function CategoryDetail() {
  const [category, setCategory] = useState([]);
  const { slug } = useParams();
  const [activeCategorySlug, setActiveCategorySlug] = useState(slug);

  
  useEffect(() => {
    const fetchCategory = async () => {
      const data = await getCategory(activeCategorySlug);
      setCategory(data);
    };

    fetchCategory();
  }, [activeCategorySlug]);

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Vendor", href: "/" },
          { label: category?.name || "Danh mục" },
        ]}
      />

      <div class="container pt-5">
        <div class="grid grid-cols-10 gap-4">
          <div class="col-span-2">
            <CategoryList
              direction="vertical"
              onChangeCategory={setActiveCategorySlug}
              activeCategorySlug={activeCategorySlug}
            />
          </div>
          <div class="col-span-8">
            <ProductList col="4" categorySlug={activeCategorySlug} />
          </div>
        </div>
      </div>
    </>
  );
}
