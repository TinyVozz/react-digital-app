const Breadcrumb = ({ items }) => {
  return (
    <>
      <div className="container">
        <nav className="flex max-w-screen-xl mx-auto pt-5" aria-label="Breadcrumb">
        <ol className="inline-flex items-center space-x-1 md:space-x-2">
          {items.map((item, index) => (
            <li key={index} className="inline-flex items-center">
              {index === items.length - 1 ? (
                <span className="text-sm capitalize font-medium text-gray-600">
                  {item.label}
                </span>
              ) : (
                <>
                  <a
                    href={item.href}
                    className="text-sm capitalize font-medium text-gray-600 hover:text-blue-600"
                  >
                    {item.label}
                  </a>
                  <i className="text-gray-600 bx bx-chevron-right"></i>
                </>
              )}
            </li>
          ))}
        </ol>
      </nav>
      </div>
    </>
  );
};

export default Breadcrumb;
