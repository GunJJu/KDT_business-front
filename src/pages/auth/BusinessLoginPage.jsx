import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBusinessAuth } from "../../hooks/useBusinessAuth";
import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";

const BusinessLoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const { login } = useBusinessAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login({ email, password });
      navigate("/business/dashboard");
    } catch (err) {
      setError(err.message || "로그인에 실패했습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout-page">
      <div className="auth-layout-container">
        <div className="auth-layout-content">
          {/* 왼쪽: 로그인 폼 */}
          <div className="auth-layout-form-section">
            <div className="common-form login-form">
              <div className="form-header">
                <h1 className="form-title">Login</h1>
                <p className="form-subtitle">로그인해주세요</p>
              </div>

              {/* 개발용 샘플 계정 안내 */}
              <div className="sample-account-info">
                <p>📌 테스트 계정</p>
                <p>이메일: business@hotel.com</p>
                <p>비밀번호: business1234</p>
              </div>

              {error && <ErrorMessage message={error} />}

              <form onSubmit={handleSubmit} className="form-content">
                <div className="form-group">
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="business@hotel.com"
                    required
                    disabled={loading}
                  />
                  <label htmlFor="email">Email</label>
                </div>

                <div className="form-group">
                  <div className="password-input-wrapper">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="비밀번호를 입력하세요"
                      required
                      disabled={loading}
                    />
                    <label htmlFor="password">Password</label>
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "비밀번호 숨기기" : "비밀번호 보기"}
                    >
                      {showPassword ? "👁️" : "👁️‍🗨️"}
                    </button>
                  </div>
                </div>

                <div className="form-options">
                  <label className="checkbox-wrapper">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    <span className="checkbox-label">비밀번호 기억하기</span>
                  </label>
                  <a href="#" className="forgot-password">Forgot Password</a>
                </div>

                <button type="submit" className="btn btn--primary btn--block" disabled={loading}>
                  {loading ? "로그인 중..." : "Login"}
                </button>

                <div className="signup-link">
                  <button
                    type="button"
                    onClick={() => navigate("/business/signup")}
                    className="btn btn--accent btn--block"
                  >
                    회원가입
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* 오른쪽: 이미지 */}
          <div className="auth-layout-image-section">
            <div className="login-image-section">
              <div className="hotel-image-wrapper">
                <div className="hotel-image-placeholder"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessLoginPage;

