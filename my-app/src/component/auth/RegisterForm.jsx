import { useEffect, useState } from "react";
import * as UserService from "../../service/UserService";
import * as Message from "../message/Message.jsx";
import { useMutationHooks } from "../../hooks/useMutationHook";

const RegisterForm = ({ setIsRegister }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const mutation = useMutationHooks((data) => UserService.signupUser(data));

  const { data, isSuccess } = mutation;

  useEffect(() => {
    if (isSuccess && data?.status == "OK") {
      setIsRegister(false);
      Message.success();
    } else if (data?.status == "ERR") {
      Message.error();
    }
  }, [data, isSuccess]);

  const handleSignUp = (e) => {
    mutation.mutate({
      email,
      password,
      confirmPassword,
    });
    console.log("Sign-Up", email, password, confirmPassword);
    e.preventDefault();
  };

  console.log("mutation", mutation);

  return (
    /* Form Đăng Ký */
    <form className="space-y-4">
      {/* Register Gmail */}
      <div>
        <label
          htmlFor="register-email"
          className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
        >
          Tên đăng nhập email
        </label>
        <input
          type="email"
          name="register-email"
          id="register-email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
          placeholder="name@company.com"
          required
        />
      </div>

      {/* Register Password */}
      <div>
        <label
          htmlFor="register-password"
          className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
        >
          Mật khẩu
        </label>

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"} // 🔹 Toggle type
            name="register-password"
            id="register-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
            required
          />
          <i
            onClick={() => setShowPassword(!showPassword)}
            className={`absolute top-1/4 right-[15px] cursor-pointer 
    ${showPassword ? "ri-eye-off-line" : "ri-eye-line"}`}
          ></i>
        </div>
      </div>

      {/* Confirm Password */}
      <div>
        <label
          htmlFor="confirm-password"
          className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
        >
          Nhập lại mật khẩu
        </label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"} // 🔹 Toggle type
            name="confirm-password"
            id="confirm-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="••••••••"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
            required
          />
          <i
            onClick={() => setShowPassword(!showPassword)}
            className={`absolute top-1/4 right-[15px] cursor-pointer 
    ${showPassword ? "ri-eye-off-line" : "ri-eye-line"}`}
          ></i>
        </div>
      </div>

      {data?.status == "ERR" && <div style={{ color: "red", marginTop: "10px", textAlign: "center" }}>{data?.message}</div>}
      {/* Đăng ký btn */}
      <button
        type="submit"
        onClick={handleSignUp}
        className="w-full text-white bg-green-600 hover:bg-green-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
      >
        Đăng ký
      </button>

      <p className="text-sm text-center">
        Đã có tài khoản?{" "}
        <span
          onClick={() => setIsRegister(false)}
          className="text-blue-600 cursor-pointer hover:underline"
        >
          Đăng nhập
        </span>
      </p>
    </form>
  );
};

export default RegisterForm;
