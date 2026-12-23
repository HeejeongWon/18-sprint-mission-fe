// 필요한 파일 불러오기
import logo from "../../assets/images/logo.svg";
import logoMobile from "../../assets/images/logo-mobile.png";
import "./Header.css";

// Header 컴포넌트 선언
function Header() {
  return (
    <header>
      <div className="header-container">
        <div className="header-left">
          {/* 로고 영역 */}
          <div className="header-logo">
            <a href="/">
              <picture>
                <source media="(max-width: 743px)" srcSet={logoMobile} />
                <img src={logo} alt="판다마켓" />
              </picture>
            </a>
          </div>

          {/* 내비게이션 영역 */}
          <nav className="header-nav">
            <ul>
              <li>
                <a href="/boards">자유게시판</a>
              </li>
              <li>
                <a href="/">중고마켓</a>
              </li>
            </ul>
          </nav>
        </div>

        {/* 로그인 버튼 영역 */}
        <div className="login">
          <a href="/login">로그인</a>
        </div>
      </div>
    </header>
  );
}

// 다른 파일에서 사용할 수 있도록 내보내기
export default Header;
