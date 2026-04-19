import { generateSimpleToken } from "../../helpers/random";
import { checkExits, register } from "../../service/usersService";
import { useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const fullName = formData.get("fullName");
    const email = formData.get("email");
    const password = formData.get("password");

    if (!fullName.trim() || !email.trim() || !password.trim()) {
      alert("Vui lòng điền đầy đủ thông tin!");
      return;
    }

    const checkExitsEmail = await checkExits("email", email);

    if (checkExitsEmail.length > 0) {
      alert("Email đã tồn tại");
    } else {
      const options = {
        fullName: fullName,
        email: email,
        password: password,
        token: generateSimpleToken(),
      };

      const response = await register(options);
      if (response) {
        navigate("/login");
      } else {
        alert("Đăng ký thất bại!");
      }
    }
  };

  return (
    <>
      <div className="register">
        <form onSubmit={handleSubmit}>
          <h2>Register Quiz</h2>
          <div>
            <input type="text" name="fullName" placeholder="Nhập họ tên" required />
          </div>
          <div>
            <input type="email" name="email" placeholder="Nhập email" required />
          </div>
          <div>
            <input type="password" name="password" placeholder="Nhập mật khẩu" required />
          </div>
          <div>
            <button type="submit">Đăng ký</button>
          </div>
        </form>
      </div>
    </>
  )
}

export default Register;