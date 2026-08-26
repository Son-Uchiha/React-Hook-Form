# Hướng Dẫn Toàn Tập: React Hook Form Trong Dự Án Thực Tế

Chào mừng bạn đến với tài liệu hướng dẫn sử dụng **React Hook Form (RHF)**. Tài liệu này được thiết kế theo chuẩn văn bản kỹ thuật (documentation), cung cấp từ lý thuyết nền tảng đến các kỹ thuật nâng cao kết hợp cùng **Yup** và **Material UI (MUI)**. 

---

## Mục lục
1. [Giới thiệu React Hook Form](#1-giới-thiệu-react-hook-form)
2. [React Hook Form cơ bản với Bootstrap](#2-react-hook-form-cơ-bản-với-bootstrap)
3. [React Hook Form + Yup Validation](#3-react-hook-form--yup-validation)
4. [React Hook Form với Material UI (MUI)](#4-react-hook-form-với-material-ui-mui)
5. [Ví dụ thực tế: RHF + Yup + Material UI](#5-react-hook-form--yup--material-ui)
6. [Best Practices (Thực hành tốt nhất)](#6-best-practices)
7. [Tổng kết](#7-tổng-kết)

---

## 1. Giới thiệu React Hook Form

### React Hook Form là gì?
**React Hook Form** là một thư viện gọn nhẹ giúp quản lý trạng thái (state) và kiểm tra dữ liệu (validation) của form trong React. Điểm khác biệt lớn nhất của thư viện này là nó ưu tiên sử dụng **Uncontrolled Components** (thông qua `ref`), giúp giảm thiểu việc re-render không cần thiết.

### Ưu điểm vượt trội (Tại sao React Hook Form đánh bại Formik?)
Nếu bạn đã từng làm việc với **Formik** (giải pháp quản lý form từng rất phổ biến), bạn sẽ thấy RHF giải quyết triệt để các hạn chế của Formik, đặc biệt là về hiệu năng (Performance):

* **Giải quyết vấn đề Re-render (Kết xuất lại):** 
  * **Formik** lưu dữ liệu bằng React State (Controlled). Mỗi khi bạn gõ 1 ký tự vào input, toàn bộ Form và tất cả input bên trong đều bị ép render lại. Nếu form có 20 trường, bạn gõ 10 ký tự, UI sẽ phải render lại 200 lần, gây giật lag nghiêm trọng trên thiết bị yếu.
  * **RHF** sử dụng `ref` để lưu giá trị trực tiếp tại DOM nội tại (Uncontrolled). Việc bạn gõ phím **không gây ra bất kỳ re-render nào** cho React. Form chỉ render lại khi thực sự cần thiết (ví dụ: kích hoạt text báo lỗi).
* **Tốc độ khởi tạo (Mounting):** RHF không cần lặp qua cấu trúc cây DOM để khởi tạo State phức tạp như Formik. Nhờ vậy, tốc độ hiển thị form lần đầu của RHF nhanh hơn khoảng 13-20%.
* **Code ngắn gọn và "phẳng" hơn:** RHF thiết kế chuẩn cho Hooks, sử dụng cú pháp `{...register('name')}` gom toàn bộ logic vào 1 dòng. Tránh được tình trạng code lồng ghép (nested) dày đặc như cách dùng `<Formik>` và `<Field>`.
* **Dung lượng siêu nhẹ:** RHF không chứa dependency phụ thuộc, dung lượng chỉ khoảng ~10KB (minified + gzipped), giúp tải trang mượt mà hơn.

### Khi nào nên sử dụng?
* Bất cứ khi nào dự án của bạn có các form từ đơn giản (Login, Contact) đến cực kỳ phức tạp (Wizard forms nhiều bước, form động).
* Khi form của bạn quá lớn, dẫn đến hiện tượng giật lag mỗi khi người dùng gõ phím.

### Cách cài đặt
Mở terminal và chạy lệnh sau tại thư mục dự án của bạn:

```bash
npm install react-hook-form
```

---

## 2. React Hook Form cơ bản với Bootstrap

Trong phần này, chúng ta sẽ làm quen với các hàm cơ bản của RHF và kết hợp class của Bootstrap để hiển thị giao diện.

### Các khái niệm cốt lõi:
* `useForm()`: Custom hook chính. Gọi hook này để lấy ra các hàm và object cấu hình form.
* `register()`: Hàm dùng để "đăng ký" một thẻ `<input>` (hoặc `<select>`, `<textarea>`) vào RHF để nó bắt đầu theo dõi giá trị và validate.
* `handleSubmit()`: Hàm bọc (wrapper) được gọi khi form submit. Nó sẽ tự động kiểm tra lỗi, nếu **không có lỗi** thì mới gọi hàm xử lý (onSubmit) của bạn.
* `formState.errors`: Object chứa toàn bộ lỗi của form hiện tại.

### Hiển thị lỗi bằng Bootstrap
Bootstrap cung cấp sẵn class `is-invalid` (để viền đỏ thẻ input) và `invalid-feedback` (để hiển thị text màu đỏ báo lỗi). Chúng ta sẽ tận dụng nó cùng với RHF.

### Ví dụ: Form Đăng Ký Cơ Bản

```jsx
import React from 'react';
import { useForm } from 'react-hook-form';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function BasicRegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: 'onChange' }); // mode: 'onChange' giúp validate ngay khi gõ

  const onSubmit = (data) => {
    console.log('Dữ liệu hợp lệ:', data);
    alert('Đăng ký thành công!');
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '500px' }}>
      <h2 className="mb-4">Đăng Ký (RHF + Bootstrap)</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        
        {/* Họ tên */}
        <div className="mb-3">
          <label className="form-label">Họ và tên</label>
          <input
            type="text"
            className={`form-control ${errors.fullName ? 'is-invalid' : ''}`}
            {...register('fullName', {
              required: 'Họ tên là bắt buộc',
              minLength: { value: 3, message: 'Họ tên phải từ 3 ký tự' }
            })}
          />
          {errors.fullName && <div className="invalid-feedback">{errors.fullName.message}</div>}
        </div>

        {/* Email */}
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
            {...register('email', {
              required: 'Email là bắt buộc',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Email không hợp lệ'
              }
            })}
          />
          {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
        </div>

        {/* Mật khẩu */}
        <div className="mb-3">
          <label className="form-label">Mật khẩu</label>
          <input
            type="password"
            className={`form-control ${errors.password ? 'is-invalid' : ''}`}
            {...register('password', {
              required: 'Mật khẩu là bắt buộc',
              maxLength: { value: 20, message: 'Mật khẩu tối đa 20 ký tự' }
            })}
          />
          {errors.password && <div className="invalid-feedback">{errors.password.message}</div>}
        </div>

        <button type="submit" className="btn btn-primary w-100">Đăng ký</button>
      </form>
    </div>
  );
}
```

**Giải thích code quan trọng:**
* `{...register('email', { required: '...', pattern: '...' })}`: Dấu spread `...` truyền các thuộc tính như `onChange`, `onBlur`, `name`, `ref` vào thẻ input.
* `errors.email ? 'is-invalid' : ''`: Đây là kỹ thuật thêm class động. Nếu có lỗi, input sẽ bị viền đỏ.

---

## 3. React Hook Form + Yup Validation

### Yup là gì?
**Yup** là một thư viện xây dựng các lược đồ (schema) để parse và validate dữ liệu. Nó cho phép bạn viết các quy tắc kiểm tra dữ liệu bằng chuỗi logic rất tự nhiên và dễ đọc.

### Tại sao nên dùng Yup thay vì validate trực tiếp bằng `register()`?
* **Code sạch hơn (Cleaner Code):** JSX của bạn sẽ không bị nhồi nhét quá nhiều logic (như regex, min, max, custom validate). Toàn bộ luật lệ (rules) được tách riêng biệt.
* **Xác thực đa trường (Cross-field validation):** Ví dụ điển hình là kiểm tra *Xác nhận mật khẩu* có giống với *Mật khẩu* hay không. Điều này làm bằng `register` rất khó, nhưng với Yup thì cực kỳ dễ (`oneOf`).

### Cài đặt
Bạn cần cài Yup và một "cầu nối" (resolver) để RHF hiểu được Yup:

```bash
npm install yup @hookform/resolvers
```

### Luồng hoạt động:
1. **User nhập dữ liệu** vào input.
2. **React Hook Form** cập nhật giá trị vào state nội bộ.
3. RHF chuyển toàn bộ dữ liệu qua **Yup Schema** (thông qua `yupResolver`).
4. Yup kiểm tra. Nếu vi phạm, nó trả lỗi về. RHF lưu vào `formState.errors`.
5. **UI (Giao diện)** re-render và hiển thị báo lỗi cho user.

### Ví dụ: Tích hợp RHF và Yup

```jsx
import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import 'bootstrap/dist/css/bootstrap.min.css';

// 1. Tạo Schema
const schema = yup.object({
  email: yup.string()
    .required('Vui lòng nhập email')
    .email('Định dạng email không hợp lệ'),
  password: yup.string()
    .required('Vui lòng nhập mật khẩu')
    .min(8, 'Mật khẩu phải từ 8 ký tự'),
  confirmPassword: yup.string()
    .required('Vui lòng xác nhận mật khẩu')
    .oneOf([yup.ref('password')], 'Mật khẩu xác nhận không khớp'), // Liên kết với field password
});

export default function YupRegisterForm() {
  // 2. Tích hợp resolver
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = (data) => console.log('Data:', data);

  return (
    <div className="container mt-4" style={{ maxWidth: '400px' }}>
      <form onSubmit={handleSubmit(onSubmit)}>
        
        {/* Lúc này input rất sạch, chỉ còn {...register('name')} */}
        <div className="mb-3">
          <label>Email</label>
          <input
            type="email"
            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
            {...register('email')} 
          />
          <div className="invalid-feedback">{errors.email?.message}</div>
        </div>

        <div className="mb-3">
          <label>Mật khẩu</label>
          <input
            type="password"
            className={`form-control ${errors.password ? 'is-invalid' : ''}`}
            {...register('password')}
          />
          <div className="invalid-feedback">{errors.password?.message}</div>
        </div>

        <div className="mb-3">
          <label>Xác nhận mật khẩu</label>
          <input
            type="password"
            className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
            {...register('confirmPassword')}
          />
          <div className="invalid-feedback">{errors.confirmPassword?.message}</div>
        </div>

        <button className="btn btn-success w-100">Đăng Ký</button>
      </form>
    </div>
  );
}
```

---

## 4. React Hook Form với Material UI (MUI)

### Tại sao MUI cần `Controller`? Sự khác biệt với `register()`?
Hàm `register()` hoạt động hoàn hảo dựa trên việc lấy tham chiếu (ref) của các thẻ HTML gốc (`<input>`, `<select>`). 

Tuy nhiên, các thư viện UI Component (như Material UI, Ant Design) thường bọc thẻ input nguyên thủy bên trong nhiều lớp `<div>`. Một số component đặc thù như `Select`, `Checkbox`, `RadioGroup` của MUI không cung cấp `ref` chuẩn hoặc hoạt động theo cách custom. 
Để giải quyết, RHF sinh ra component `<Controller />` để làm cầu nối giữa RHF và thư viện UI bên ngoài.

### Ví dụ sử dụng các component MUI cơ bản

```jsx
import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { TextField, Select, MenuItem, RadioGroup, FormControlLabel, Radio, Checkbox } from '@mui/material';

export default function MUIComponents() {
  const { control, handleSubmit, register } = useForm({
    defaultValues: {
      username: '',     // Dùng TextField
      country: 'VN',    // Dùng Select
      gender: 'male',   // Dùng RadioGroup
      agree: false      // Dùng Checkbox
    }
  });

  return (
    <form onSubmit={handleSubmit(console.log)}>
      {/* 1. TextField: Vẫn có thể dùng register vì MUI TextField hỗ trợ inputRef truyền qua ref */}
      <TextField 
        label="Username" 
        {...register('username')} 
      />

      <br /><br />

      {/* 2. Select: Nên dùng Controller để đảm bảo hoạt động chuẩn xác */}
      <Controller
        name="country"
        control={control}
        render={({ field }) => (
          <Select {...field}>
            <MenuItem value="VN">Việt Nam</MenuItem>
            <MenuItem value="US">Mỹ</MenuItem>
          </Select>
        )}
      />

      <br /><br />

      {/* 3. Radio Group: Phải dùng Controller */}
      <Controller
        name="gender"
        control={control}
        render={({ field }) => (
          <RadioGroup {...field} row>
            <FormControlLabel value="male" control={<Radio />} label="Nam" />
            <FormControlLabel value="female" control={<Radio />} label="Nữ" />
          </RadioGroup>
        )}
      />

      <br /><br />

      {/* 4. Checkbox: Cần gán field.value vào thuộc tính checked của Checkbox */}
      <Controller
        name="agree"
        control={control}
        render={({ field }) => (
          <FormControlLabel
            control={<Checkbox {...field} checked={field.value} />}
            label="Tôi đồng ý với điều khoản"
          />
        )}
      />
    </form>
  );
}
```

---

## 5. React Hook Form + Yup + Material UI

Dưới đây là một form hoàn chỉnh kết hợp sức mạnh của cả 3 công cụ: MUI (Giao diện), Yup (Logic kiểm tra lỗi), và RHF (Quản lý trạng thái form).

**Tính năng:** Hiển thị lỗi chuẩn MUI (dùng `error={true}` và `helperText="lỗi"`).

```jsx
import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  FormControlLabel,
  RadioGroup,
  Radio,
  Checkbox,
  Box,
  Typography
} from '@mui/material';

// 1. Khai báo Schema bằng Yup
const schema = yup.object({
  fullName: yup.string().required('Họ tên không được để trống'),
  email: yup.string().required('Email không được để trống').email('Email không đúng định dạng'),
  password: yup.string().required('Vui lòng nhập mật khẩu').min(8, 'Tối thiểu 8 ký tự'),
  confirmPassword: yup.string()
    .oneOf([yup.ref('password')], 'Mật khẩu xác nhận phải trùng khớp')
    .required('Vui lòng xác nhận mật khẩu'),
  gender: yup.string().required('Vui lòng chọn giới tính'),
  country: yup.string().required('Vui lòng chọn quốc gia'),
  terms: yup.boolean().oneOf([true], 'Bạn phải đồng ý với điều khoản để tiếp tục')
});

export default function CompleteMUIForm() {
  const {
    control, // Dùng để pass vào Controller
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      gender: 'male',
      country: '',
      terms: false,
    }
  });

  const onSubmit = (data) => {
    console.log('Form Submitted Successfully', data);
    alert('Thành công! Mở console để xem dữ liệu');
  };

  return (
    <Box sx={{ maxWidth: 500, mx: 'auto', mt: 4, p: 3, boxShadow: 3, borderRadius: 2 }}>
      <Typography variant="h5" align="center" mb={3}>
        Đăng Ký Tài Khoản
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Full Name */}
        <Controller
          name="fullName"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Họ và tên"
              fullWidth
              margin="normal"
              error={!!errors.fullName} // Ép kiểu boolean: nếu có lỗi -> true
              helperText={errors.fullName?.message} // Hiển thị text lỗi
            />
          )}
        />

        {/* Email */}
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Email"
              fullWidth
              margin="normal"
              error={!!errors.email}
              helperText={errors.email?.message}
            />
          )}
        />

        {/* Mật khẩu */}
        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              type="password"
              label="Mật khẩu"
              fullWidth
              margin="normal"
              error={!!errors.password}
              helperText={errors.password?.message}
            />
          )}
        />

        {/* Xác nhận Mật khẩu */}
        <Controller
          name="confirmPassword"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              type="password"
              label="Xác nhận mật khẩu"
              fullWidth
              margin="normal"
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword?.message}
            />
          )}
        />

        {/* Giới tính (Radio) */}
        <FormControl component="fieldset" margin="normal" error={!!errors.gender}>
          <Typography variant="body2" color="textSecondary">Giới tính</Typography>
          <Controller
            name="gender"
            control={control}
            render={({ field }) => (
              <RadioGroup {...field} row>
                <FormControlLabel value="male" control={<Radio />} label="Nam" />
                <FormControlLabel value="female" control={<Radio />} label="Nữ" />
                <FormControlLabel value="other" control={<Radio />} label="Khác" />
              </RadioGroup>
            )}
          />
          {errors.gender && <FormHelperText>{errors.gender.message}</FormHelperText>}
        </FormControl>

        {/* Quốc gia (Select) */}
        <FormControl fullWidth margin="normal" error={!!errors.country}>
          <InputLabel id="country-label">Quốc gia</InputLabel>
          <Controller
            name="country"
            control={control}
            render={({ field }) => (
              <Select {...field} labelId="country-label" label="Quốc gia">
                <MenuItem value="VN">Việt Nam</MenuItem>
                <MenuItem value="US">Mỹ</MenuItem>
                <MenuItem value="JP">Nhật Bản</MenuItem>
              </Select>
            )}
          />
          {errors.country && <FormHelperText>{errors.country.message}</FormHelperText>}
        </FormControl>

        {/* Điều khoản (Checkbox) */}
        <FormControl margin="normal" error={!!errors.terms}>
          <Controller
            name="terms"
            control={control}
            render={({ field }) => (
              <FormControlLabel
                control={<Checkbox {...field} checked={field.value} />}
                label="Tôi đồng ý với điều khoản sử dụng"
              />
            )}
          />
          {errors.terms && <FormHelperText>{errors.terms.message}</FormHelperText>}
        </FormControl>

        {/* Submit */}
        <Button 
          type="submit" 
          variant="contained" 
          color="primary" 
          fullWidth 
          size="large" 
          sx={{ mt: 3 }}
        >
          Đăng Ký
        </Button>
      </form>
    </Box>
  );
}
```

---

## 6. Best Practices

Để duy trì source code sạch và dễ bảo trì, hãy ghi nhớ những quy tắc sau:

### Khi nào dùng `register()`, khi nào dùng `<Controller />`?
* Dùng **`register()`** cho các thẻ input native HTML cơ bản (`<input>`, `<select>`, `<textarea>`) hoặc các UI component có hỗ trợ truyền `ref` thẳng vào DOM element (ví dụ MUI `TextField` có thể dùng register, Bootstrap UI).
* Dùng **`<Controller />`** khi bạn dùng các Custom Component phức tạp của các UI Library (ví dụ: `DatePicker`, `Select` của MUI, `Switch`, v.v) nơi `ref` không được bộc lộ một cách rõ ràng. Cứ "UI phức tạp -> dùng Controller".

### Khi nào nên dùng Yup?
Thực tế, **luôn luôn nên dùng Yup** (hoặc Zod) trong các dự án thực tế. Ngay cả với các form đơn giản (chỉ 2-3 trường), việc tách logic validation ra khỏi UI giúp code của bạn chuẩn kiến trúc (clean architecture) hơn.

### Tách schema validation ra file riêng
Tuyệt đối không nhồi nhét Schema Yup vào chung file với component UI nếu form đó dài quá 5 trường. Bạn nên tổ chức dự án như sau:

```text
src/
├── components/          # Chứa các component dùng chung (Nút bấm, Input Wrapper...)
├── pages/
│   └── RegisterPage/
│       ├── index.tsx                 # UI Component chính chứa React Hook Form
│       └── register.schema.ts        # Chứa logic Yup validation xuất ra schema
```

*Ví dụ file `register.schema.ts`:*
```typescript
import * as yup from 'yup';

export const registerSchema = yup.object({
  email: yup.string().email('Sai format').required('Bắt buộc nhập'),
  // ...
});
```

Ở file UI (`index.tsx`), bạn chỉ cần: `import { registerSchema } from './register.schema';`

---

## 7. Tổng kết

Tài liệu này đã cung cấp cho bạn bức tranh toàn cảnh để master **React Hook Form** trong các dự án thực tế:

* **React Hook Form:** Công cụ tối ưu hoá form hiệu năng cao, ít re-render.
* **Bootstrap:** Sử dụng kết hợp `register()` với các class báo lỗi `is-invalid`.
* **Material UI (MUI):** Cần thiết phải kết hợp với `<Controller />` để kiểm soát các component phức tạp không dễ dàng bind (gắn) `ref`.
* **Yup & yupResolver:** Cặp đôi hoàn hảo giúp bạn tách bạch logic "kiểm tra tính đúng đắn của dữ liệu" ra khỏi "giao diện hiển thị". Nó cung cấp API khai báo schema trực quan, mạnh mẽ.

Với những mô hình và template được đưa ra trong bài, bạn hoàn toàn có thể tự tin triển khai hệ thống form cho bất kỳ ứng dụng React / NextJS hiện đại nào! Chúc bạn code vui vẻ!
