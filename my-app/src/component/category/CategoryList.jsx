import Category from "./Category";
import { getCategories } from "../../utils/api";
import { useEffect, useState } from "react";

const CategoryList = ({ direction, activeCategorySlug, onChangeCategory }) => {
  const [categoryList, getCategoryList] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      const data = await getCategories();
      getCategoryList(data);
    };
    fetchCategories();
  }, []);

  if (direction === "vertical")
    // Dọc
    return (
      <>
        <div className="bg-white py-4 rounded-lg">
          {categoryList.map((categoryItem) => (
            <Category
              categoryId={activeCategorySlug}
              
              
              isActive={categoryItem.slug === activeCategorySlug}
              direction={direction}
              category={categoryItem}
              onClick={()=>{onChangeCategory(categoryItem.slug)}}
            />
          ))}
        </div>
      </>
    );

  // Ngang
  return (
    <div className="block width-full bg-white rounded-md shadow-sm">
      <div className="grid grid-cols-10">
        {categoryList.map((categoryItem) => (
          <Category key={categoryItem.slug} category={categoryItem} />
        ))}
      </div>
    </div>
  );
};

export default CategoryList;
