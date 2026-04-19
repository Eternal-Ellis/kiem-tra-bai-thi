import { getCookie } from "../../helpers/cookie";

function Home() {
  const cookie = getCookie("id");

  return (
    <>
      {cookie ? <>
        <div className="home-container">
        <section className="hero">
          <h1 className="hero-title">Chào mừng đến với Quiz App</h1>
          <p className="hero-desc">
            Nơi bạn có thể ôn tập kiến thức lập trình thông qua các bài trắc nghiệm thú vị. 
            Hệ thống bao gồm HTML, CSS, JavaScript và ReactJS.
          </p>
          <button className="btn-start">Khám phá ngay</button>
        </section>

        {/* Phần giới thiệu tính năng */}
        <div className="features-grid">
          <div className="feature-card">
            <h3>Trắc nghiệm đa dạng</h3>
            <p>Hơn 40 câu hỏi được biên soạn kỹ lưỡng.</p>
          </div>
          <div className="feature-card">
            <h3>Kết quả tức thì</h3>
            <p>Xem điểm và đáp án ngay sau khi hoàn thành bài thi.</p>
          </div>
          <div className="feature-card">
            <h3>Hoàn toàn miễn phí</h3>
            <p>Học tập không giới hạn, truy cập mọi lúc mọi nơi.</p>
          </div>
        </div>
      </div>
      </> : <>
        <h2>Vui lòng đăng nhập tài khoản mật khẩu</h2>
        <h3>Tài khoản: quochuy6366@gmail.com</h3>
        <h3>Mật khẩu: huyhuy</h3>
      </>}
    </>
    
  )
}

export default Home;