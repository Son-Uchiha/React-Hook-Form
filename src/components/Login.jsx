import "bootstrap/dist/css/bootstrap.min.css";
import { useForm } from "react-hook-form";
const Login = () => {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    // clearErrors,
    formState: { errors },
  } = useForm({
    criteriaMode: "all",
    mode: "onSubmit",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      account_type: 0,
    },
    resolver: undefined,
  });

  const onSubmit = ({ email, password }) => {
    if (email !== "admin@gmail.com" || password !== "123456") {
      setError("email", {
        message: "Sai email hoặc mật khẩu",
      });
    }
    reset({
      name: "",
      email: "",
      password: "",
      account_type: 0,
    });

    // if (account_type === "1") {
    //   clearErrors("email");
    // }
  };

  return (
    <div className="mx-auto w-50 py-3">
      <h2 className="text-center">Đăng nhập</h2>
      <form action="" onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
          <label htmlFor="">Tên</label>
          <input
            type="text"
            className="form-control"
            placeholder="Tên..."
            {...register("name", {
              required: "Vui lòng nhập tên",
              minLength: {
                value: 5,
                message: "Tên phải từ năm ký tự trở lên",
              },
              maxLength: {
                value: 20,
                message: "Tên không vượt quá 20 ký tự",
              },
            })}
          />
          {errors.name && <span className="text-danger">{errors.name?.message}</span>}
        </div>
        <div className="mb-3">
          <label htmlFor="">Email</label>
          <input
            type="text"
            className="form-control"
            placeholder="Email..."
            {...register("email", {
              required: "Vui lòng nhập email",
              //   minLength: 10,
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: "Định dạng mail không hợp lệ",
              },
              validate: async (email) => {
                if (!email) {
                  return "Vui lòng nhập email";
                }
                const response = await fetch(`https://jsonplaceholder.typicode.com/users?email=${email}`);
                const data = await response.json();
                if (data.length > 0) {
                  return "Email đã tồn tại";
                }
                return true;
              },
            })}
          />
          {errors.email && <span className="text-danger">{errors.email?.message}</span>}
          {/* {errors?.email?.types?.required && <span className="text-danger">Vui lòng nhập email</span>}
          {errors?.email?.types?.minLength && <span className="text-danger">Độ dài ko phù hợp</span>}
          {errors?.email?.types?.pattern && <span className="text-danger">Email không đúng định dạng</span>} */}
        </div>
        <div className="mb-3">
          <label htmlFor="">Mật khẩu</label>
          <input
            type="password"
            className="form-control"
            placeholder="Mật khẩu..."
            {...register("password", {
              required: "Vui lòng nhập password",
              pattern: {
                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                message: "Mật khẩu phải từ 8 ký tự, bao gồm chữ hoa, chữ thường, số và ký tự đặc biệt.",
              },
            })}
          />
          {errors.password && <span className="text-danger">{errors.password?.message}</span>}
        </div>
        <div className="mb-3">
          <label htmlFor="">Loại tài khoản</label>
          <select
            className="form-select"
            {...register("account_type", {
              validate: (value) => {
                if (+value === 0) {
                  return "Vui lòng chọn loại tài khoản";
                }
              },
            })}
          >
            <option value="0">Chọn loại tài khoản</option>
            <option value="1">Quản trị</option>
            <option value="2">Khách</option>
          </select>
          {errors.account_type && <span className="text-danger">{errors.account_type?.message}</span>}
        </div>
        <div className="d-grid">
          <button className="btn btn-primary">Đăng nhập</button>
        </div>
      </form>
    </div>
  );
};

export default Login;
