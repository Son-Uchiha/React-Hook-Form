import "bootstrap/dist/css/bootstrap.min.css";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Select from "@mui/material/Select";
import { FormControl, InputLabel, MenuItem } from "@mui/material";
const App = () => {
  const schema = yup.object({
    email: yup.string().required("Email là bắt buộc phải nhập").email("Email không hợp lệ"),
    password: yup.string().required("Mật khẩu là bắt buộc phải nhập").min(6),
    account_type: yup.number().required("Vui lòng chọn loại tài khoản").moreThan(0, "Vui lòng chọn loại tài khoản"),
  });
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm(
    // resolver dùng để validate với yup
    {
      resolver: yupResolver(schema),
      defaultValues: {
        email: "",
        password: "",
        account_type: 0,
      },
    },
  );

  const handleLogin = (data) => {
    console.log(data);
  };
  return (
    <div className="mx-auto w-50 py-3">
      <h2 className="text-center">Đăng nhập</h2>
      <form action="" onSubmit={handleSubmit(handleLogin)}>
        <div className="mb-3">
          <label>Email</label>
          <input type="text" className="form-control" placeholder="Email..." {...register("email")} />
          {errors.email && <span className="text-danger">{errors.email?.message}</span>}
        </div>
        <div className="mb-3">
          <label>Mật khẩu</label>
          <input type="password" className="form-control" placeholder="Mật khẩu..." {...register("password")} />
          {errors.password && <span className="text-danger">{errors.password?.message}</span>}
        </div>
        <div className="mb-3">
          <Controller
            control={control}
            name="account_type"
            render={({ field }) => {
              return (
                <FormControl fullWidth>
                  <InputLabel id="demo-simple-select-label">Loại tài khoản</InputLabel>
                  <Select labelId="demo-simple-select-label" id="demo-simple-select" {...field} label="Loại tài khoản">
                    <MenuItem value={0}>Chọn loại </MenuItem>
                    <MenuItem value={10}>Ten</MenuItem>
                    <MenuItem value={20}>Twenty</MenuItem>
                    <MenuItem value={30}>Thirty</MenuItem>
                  </Select>
                </FormControl>
              );
            }}
          />
          {errors.account_type && <span className="text-danger">{errors.account_type.message}</span>}
        </div>
        <div className="d-grid">
          <button className="btn btn-primary">Đăng nhập</button>
        </div>
      </form>
    </div>
  );
};

export default App;
