import { useEffect, useState } from "react";
import * as UserService from "../../service/UserService";
import { useMutationHooks } from "../../hooks/useMutationHook";
import { jwtDecode } from "jwt-decode";

const LoginForm = ({ setIsRegister }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const mutation = useMutationHooks((data) => UserService.loginUser(data));

  const { data, isSuccess } = mutation;

  useEffect(() => {
    if(isSuccess){
      localStorage.setItem('access_token', data?.access_token);
      if(data?.access_token){
        const decoded = jwtDecode(data?.access_token);
        console.log('decoded', decoded);
        if(decoded?.id){

        }
      }
    }
  }, [isSuccess])

  const handleGetDetailsUser = async (id, token) => {
    const res = await UserService.getDetailUser(id, token)
  }

  const handleSignIn = (e) => {
    mutation.mutate({
      email,
      password,
    });
    console.log("Sign-In", email, password);
    e.preventDefault();
  };

  return (
    <form className="space-y-4" onSubmit={handleSignIn}>
      <div>
        <label htmlFor="email" className="block mb-2 text-sm font-medium">
          Tên đăng nhập email
        </label>
        <input
          type="email"
          id="email"
          placeholder="name@company.com"
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="relative">
        <label htmlFor="password" className="block mb-2 text-sm font-medium">
          Mật khẩu
        </label>
        <input
          type={showPassword ? "text" : "password"}
          id="password"
          placeholder="••••••••"
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
          onChange={(e) => setPassword(e.target.value)}
        />
        <i
          className={`absolute top-1/3 translate-y-2/3 right-[15px] cursor-pointer  ${
            showPassword ? "ri-eye-off-line" : "ri-eye-line"
          }`}
          onClick={() => setShowPassword(!showPassword)}
        ></i>
      </div>

      <button
        type="submit"
        className="w-full py-2.5 bg-blue-600 text-white rounded-lg"
      >
        Đăng nhập
      </button>

      <p className="text-center text-sm">
        Chưa có tài khoản?{" "}
        <span
          onClick={() => setIsRegister(true)}
          className="text-blue-600 cursor-pointer"
        >
          Đăng ký ngay
        </span>
      </p>
    </form>
  );
};

export default LoginForm;
