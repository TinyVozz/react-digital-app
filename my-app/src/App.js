import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import Cart from "./pages/cart/cart";
import ProdutCategory from "./component/product/productDetail/ProdutCategory";
import CategoryDetail from "./component/category/ProduceByCategory";
import { Toaster } from "react-hot-toast";

import Header from "./component/layout/header";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";

function App() {
  // useEffect(() => {
  //   fetchAPI();
  // }, []);

  const fetchAPI = async () => {
    const res = await axios.get(
      `${process.env.REACT_APP_API_URL_BACKEND}/product/get-all`
    );
    return res.data;
  };

  // Queries
  const query = useQuery({ queryKey: ["todos"], queryFn: fetchAPI });

  return (
    <>
      <BrowserRouter>
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/product/:slug/:id" element={<ProdutCategory />} />
          <Route path="/:slug" element={<CategoryDetail />} />
          {/* <Route path="/sign-in" element={<SignIn />} /> */}
        </Routes>

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000, // 3s tự tắt
            style: {
              background: "#333",
              color: "#fff",
              borderRadius: "8px",
            },
            success: {
              iconTheme: {
                primary: "#4ade80", // xanh lá
                secondary: "#fff",
              },
            },
            error: {
              iconTheme: {
                primary: "#f87171", // đỏ
                secondary: "#fff",
              },
            },
          }}
        />
        {/* Footer */}
      </BrowserRouter>
    </>
  );
}

export default App;
