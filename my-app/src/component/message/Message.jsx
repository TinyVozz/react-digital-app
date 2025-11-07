import toast from "react-hot-toast";

const success = (mes = "Đăng ký thành công!") => {
  toast.success(mes);
};

const error = (mes = "Đăng ký không thành công!") => {
  toast.error(mes);
};

export { success, error };
