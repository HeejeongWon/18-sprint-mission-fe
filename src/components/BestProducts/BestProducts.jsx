import useProducts from "../../hooks/useProducts.js";
import ProductCard from "../ProductCard/ProductCard.jsx";

import "./BestProducts.css";

function BestProducts({ isMobile, isTablet }) {
  // 베스트 상품 갯수 결정
  const bestPageSize = isMobile ? 1 : isTablet ? 2 : 4;

  // 베스트 상품 조회.
  // useProducts가 반환한 객체에서 products만 꺼내 bestProducts로 구조 분해 할당사용
  const { products: bestProducts } = useProducts({
    page: 1,
    pageSize: bestPageSize,
    orderBy: "favorite",
  });

  return (
    <section className="best-products">
      <h2 className="section-title">베스트 상품</h2>
      <div className="best-list">
        {bestProducts.map((product) => (
          // 프로덕트카드 콤포넌트
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default BestProducts;
