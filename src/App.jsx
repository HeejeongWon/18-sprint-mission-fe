import { useState } from "react";
import useMediaQuery from "./hooks/useMediaQuery.js";
import "./App.css";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import BestProducts from "./components/BestProducts/BestProducts.jsx";
import Products from "./components/Products/Products.jsx";

function App() {
  // 1. 화면 크기 구분
  const isMobile = useMediaQuery("(max-width: 743px)");
  const isTablet = useMediaQuery("(min-width: 744px) and (max-width: 1199px)");

  // 2. 현재 페이지 번호
  const [page, setPage] = useState(1);

  // 3. 화면별 상품 갯수 결정
  const pageSize = isMobile ? 4 : isTablet ? 6 : 10;

  // 화면 구성
  return (
    <>
      {/* 헤더  컴포넌츠  */}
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
      {/* 푸터 컴포넌츠  */}
      <Footer />
    </>
  );
}

// export
export default App;
