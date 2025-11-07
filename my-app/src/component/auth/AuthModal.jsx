import { useState } from "react";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";

const AuthModal = () => {
  const [isRegister, setIsRegister] = useState(false)
  return (
    <div
      id="login-modal"
      tabIndex="-1"
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 hidden w-full p-4 overflow-y-auto h-screen"
    >
      <div className="relative w-full max-w-md mx-auto mt-20">
        <div className="bg-white rounded-lg shadow">
          <div className="flex items-center justify-between p-4 border-b">
            <h3 className="text-lg font-semibold">
              {isRegister ? "Đăng ký" : "Đăng nhập"}
            </h3>
            <button
              data-modal-hide="login-modal"
              className="text-gray-500 hover:text-black"
            >
              ✕
            </button>
          </div>

          <div className="p-6">
            {isRegister ? (
              <RegisterForm setIsRegister={setIsRegister} />
            ) : (
              <LoginForm setIsRegister={setIsRegister} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
