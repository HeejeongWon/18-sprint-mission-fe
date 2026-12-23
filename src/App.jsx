import { useState, useEffect } from "react";

import "./App.css";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import BestProducts from "./components/BestProducts/BestProducts.jsx";
import Products from "./components/Products/Products.jsx";

function App() {
  // 8-1. 현재 브라우저 화면 너비 상태
  const [windowWidth, setWindowWidth] = useState(window.innerWidth); //window.innerWidth 는 현 브라우저 가로너비 Px로 변환해줌.

  //8-2. 화면 너비에 따라 뷰포트 구분
  const isTablet = windowWidth >= 744 && windowWidth <= 1199;
  const isMobile = windowWidth <= 743;

  // 7. 현재 페이지 번호
  const [page, setPage] = useState(1);

  // 8-3.상품 갯수 결정
  const pageSize = isMobile ? 4 : isTablet ? 6 : 10;

  //8-2. 화면크기 변경감지
  useEffect(() => {
    function handleResize() {
      const width = window.innerWidth;
      const newPageSize = width <= 743 ? 4 : width <= 1199 ? 6 : 10;

      if (pageSize !== newPageSize) {
        setPage(1);
      }
      setWindowWidth(window.innerWidth);
    }
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [pageSize]);

  // 화면 구성
  return (
    <>
      {/* 헤더는 별도 컴포넌츠  */}
      <Header />
      {/* 메인 */}
      <main>
        <div className="main-container">
          {/* 베스트 상품 */}
          <BestProducts isMobile={isMobile} isTablet={isTablet} />
          {/* 판매 상품 */}
          <Products pageSize={pageSize} page={page} setPage={setPage} />
        </div>
      </main>
      {/* 푸터는 별도 컴포넌츠  */}
      <Footer />
    </>
  );
}

// export
export default App;
