import BusinessSignupForm from "../../components/auth/BusinessSignupForm";
import AuthImageWrap from "../../components/auth/AuthImageWrap";

const BusinessSignupPage = () => {
  return (
    <div className="auth-layout-page signup-page">
      <div className="auth-layout-container">
        {/* row-reverse로 순서 반전: 폼이 오른쪽에 표시됨 */}
        <div className="auth-layout-content auth-layout-content-reverse">
          {/* 첫번째 요소 (실제로는 오른쪽에 표시) */}
          <div className="auth-layout-form-section">
            <BusinessSignupForm />
          </div>

          {/* 두번째 요소 (실제로는 왼쪽에 표시) */}
          <div className="auth-layout-image-section">
            <AuthImageWrap />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessSignupPage;