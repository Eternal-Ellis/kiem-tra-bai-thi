import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { deleteAllCookies } from "../../helpers/cookie";
import { checkLogin } from "../../actions/login";
import { useDispatch } from "react-redux";

function Logout() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    // 1. Xóa cookie
    deleteAllCookies();

    // 2. Cập nhật Redux Store ngay lập tức
    // Điều này sẽ khiến các component đang dùng useSelector tự render lại
    dispatch(checkLogin(false)); 

    // 3. Chuyển hướng
    navigate("/login");
    
    // KHÔNG CẦN window.location.reload() nữa!
  }, [dispatch, navigate]);

  return null;
}

export default Logout;