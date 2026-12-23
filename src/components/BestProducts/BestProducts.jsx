import { useState, useEffect } from "react";
import { getProducts } from "../../api/products.js";
import ProductCard from "../ProductCard/ProductCard.jsx";

import "./BestProducts.css";

function BestProducts({ isMobile, isTablet }) {
  //  베스트 상품 배열 상태
  const [bestProducts, setBestProducts] = useState([]);
  // 베스트 상품 갯수 결정
  const bestPageSize = isMobile ? 1 : isTablet ? 2 : 4;

  // 베스트 상품 조회
  useEffect(() => {
    async function fetchBestProducts() {
      const data = await getProducts({
        page: 1,
        pageSize: bestPageSize,
        orderBy: "favorite",
      });
      setBestProducts(data.list);
    }
    fetchBestProducts();
  }, [bestPageSize]);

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
