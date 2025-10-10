import React from "react";
import { useForm } from "react-hook-form";

interface FormData {
  username: string;
  password: string;
}

const LoginForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    alert(`Đăng nhập thành công!\nTài khoản: ${data.username}`);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label>Tên đăng nhập:</label><br />
        <input {...register("username", { required: true })} />
        {errors.username && <span style={{ color: "red" }}>Bắt buộc nhập</span>}
      </div>

      <div>
        <label>Mật khẩu:</label><br />
        <input type="password" {...register("password", { required: true })} />
        {errors.password && <span style={{ color: "red" }}>Bắt buộc nhập</span>}
      </div>

      <button type="submit">Đăng nhập</button>
    </form>
  );
};

export default LoginForm;
