const Category = ({ category, direction, onClick, isActive }) => {
  if (direction === "vertical")
    // Dọc
    return (
      <div
        onClick={onClick}
        className={`grid grid-cols-5 gap-2 p-4 pointer border-y hover:bg-gray-200 ${
          isActive ? "bg-gray-200" : ""
        }`}
      >
        <div className="col-span-1">
          <img src="https://dummyjson.com/image/150" alt="" className="img-custom" />
        </div>

        <div className="col-span-4">
          <span className="fs-15">{category.name}</span>
        </div>
      </div>
    );

  // Ngang
  return (
    <a
      href={"/" + category.slug}
      className="flex flex-col border border-gray-200 gap-4 py-5 justify-center items-center"
    >
      <div className="avatar-small">
        <img className="avatar-circle" src="https://dummyjson.com/image/150" alt="" />
      </div>

      <h5 className="text-sm font-medium text-gray-900  text-center">{category.name}</h5>
    </a>
  );
};

export default Category;
