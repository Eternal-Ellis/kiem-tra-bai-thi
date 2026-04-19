import { setCookie } from "../../helpers/cookie";
import { login } from "../../service/usersService";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { checkLogin } from "../../actions/login";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const email = formData.get("email");
    const password = formData.get("password");

    const response = await login(email, password);

    if (response && response.length > 0) {
      const user = response[0]; 
      
      const days = 1;
      const { id, fullName, email: userEmail, token } = user; // Destructuring để lấy dữ liệu nhanh

      setCookie("id", id, days);
      setCookie("fullName", fullName, days);
      setCookie("email", userEmail, days);
      setCookie("token", token, days);

      dispatch(checkLogin(true));
      navigate("/");
    } else {
      alert("Sai tài khoản hoặc mật khẩu!");
    }
  };

  return (
    <>
      <div className="login">
        <form onSubmit={handleSubmit}>
          <h2>Login Quiz</h2>
          <div>
            <input type="email" name="email" placeholder="Nhập email" required />
          </div>
          <div>
            <input type="password" name="password" placeholder="Nhập mật khẩu" required />
          </div>
          <div>
            <button type="submit">
              Login
            </button>
          </div>
        </form>
      </div>
    </>
  )
}

export default Login;
  