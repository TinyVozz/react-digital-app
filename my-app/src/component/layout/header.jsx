import { useState } from "react";
import AuthModal from "../auth/AuthModal";
const Header = () => {

  return (
    <header>
      <nav className="border-gray-200 bg-blue-600 dark:bg-gray-800 dark:border-gray-700">
        <div className="container flex flex-wrap gap-8 items-center justify-between mx-auto py-4">
          <a
            href="/"
            className="flex items-center space-x-3 rtl:space-x-reverse"
          >
            <img
              src="https://design.dev/assets/images/design-dev-logo.svg"
              className="h-8"
              alt="Design Dev Logo"
            />
            <span className="self-center text-white text-2xl font-bold whitespace-nowrap dark:text-white">
              Dorven
            </span>
          </a>

          <form className="flex items-center md:order-1 grow mx-auto">
            <label htmlFor="voice-search" className="sr-only">
              Search
            </label>
            <div className="relative grow">
              <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                <svg
                  className="w-4 h-4 text-gray-500 dark:text-gray-400"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 21 21"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M11.15 5.6h.01m3.337 1.913h.01m-6.979 0h.01M5.541 11h.01M15 15h2.706a1.957 1.957 0 0 0 1.883-1.325A9 9 0 1 0 2.043 11.89 9.1 9.1 0 0 0 7.2 19.1a8.62 8.62 0 0 0 3.769.9A2.013 2.013 0 0 0 13 18v-.857A2.034 2.034 0 0 1 15 15Z"
                  />
                </svg>
              </div>
              <input
                type="text"
                id="voice-search"
                className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block ps-10 p-2.5  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                placeholder="Search Mockups, Logos, Design Templates..."
                required
              />
              <button
                type="button"
                style={{ cursor: "pointer" }}
                className="absolute inset-y-0 end-0 flex items-center pe-3 text-blue-400 hover:text-blue-600 pointer"
              >
                <div style={{ borderLeft: "1px solid", width: "10px" }}>
                  &nbsp;
                </div>
                <svg
                  className="w-4 h-4 me-2"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 20 20"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                  />
                </svg>
                Search
              </button>
            </div>
          </form>

          <div className="flex items-center md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
            {/* Giỏ hàng */}
            <div className="me-3 flex flex-col items-center">
              <a
                href="/cart"
                className="text-white w-6 h-6 flex items-center justify-center text-sm rounded-full md:me-0"
              >
                <i className="bx text-white text-xl mb-0 bx-cart"></i>
              </a>

              <h6 className="text-sm text-white my-0">Giỏ hàng</h6>
            </div>

            {/* Đăng nhập */}
            <div
              id="dropdown"
              className="z-10 hidden bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44"
            >
              <ul
                className="py-2 text-sm text-gray-700 dark:text-gray-200"
                aria-labelledby="dropdownDefaultButton"
              >
                <li>
                  <a
                    href="#"
                    className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                  >
                    Sign out
                  </a>
                </li>
              </ul>
            </div>

            <div
              data-modal-target="login-modal"
              data-modal-toggle="login-modal"
              id="dropdownDefaultButton"
              data-dropdown-toggle="dropdown"
              className="ms-4 flex flex-col items-center pointer"
            >
              <div className="w-6 h-6 flex items-center justify-center text-sm rounded-full md:me-0 focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-600">
                <i className="bx text-white text-xl mb-0 bx-user"></i>
              </div>

              <h6 className="text-sm text-white my-0">Đăng nhập</h6>
            </div>
          </div>
        </div>
      </nav>

      {/* Modal đăng nhập / đăng ký */}
      <AuthModal />
    </header>
  );
};
export default Header;
