import Button from "./atoms/Button";
import ToggleDescription from "./ToggleDescription";

function HeroSection({ onCtaClick }) {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-7">
            <div className="hero-content">
              <span className="hero-badge">React Learning Portal</span>

              <h1>Học React từ cơ bản đến thực chiến</h1>

              <ToggleDescription />

              <div className="hero-actions mt-4">
                <Button
                  label="Khám phá khóa học"
                  variant="primary"
                  size="large"
                  onClick={onCtaClick}
                />
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="hero-card">
              <div className="hero-highlight">
                <span>01</span>
                <div>
                  <strong>Props & Children</strong>
                  <p>Truyền dữ liệu rõ ràng giữa các component.</p>
                </div>
              </div>

              <div className="hero-highlight">
                <span>02</span>
                <div>
                  <strong>State & Events</strong>
                  <p>Tạo UI phản hồi ngay khi người dùng tương tác.</p>
                </div>
              </div>

              <div className="hero-highlight">
                <span>03</span>
                <div>
                  <strong>Atomic Design</strong>
                  <p>Tổ chức component dễ mở rộng cho project lớn hơn.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
