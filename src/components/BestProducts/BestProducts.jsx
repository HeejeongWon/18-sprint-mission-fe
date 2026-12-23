import { useState, useEffect } from "react";
import { getProducts } from "../../api/products.js";

import blankHeart from "../../assets/icons/blank_heart.svg";
import filledHeart from "../../assets/icons/filled_heart.svg";
import "./BestProducts.css";

function BestProducts({ isMobile, isTablet }) {
  // 1.베스트 상품 배열 상태
  const [bestProducts, setBestProducts] = useState([]);
  // 8-4 베스트 상품 갯수 결정
  const bestPageSize = isMobile ? 1 : isTablet ? 2 : 4;

  //1.베스트 상품 조회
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
          <div className="product-card" key={product.id}>
            <img
              className="product-image"
              src={product.images[0]}
              alt={product.name}
            />
            <div className="product-info">
              <h3 className="product-name"> {product.name} </h3>
              <p className="product-price">
                {product.price.toLocaleString("ko-KR")}원
              </p>
              <div className="heart-count">
                <img
                  src={product.isFavorite ? filledHeart : blankHeart}
                  alt="좋아요"
                />
                <span> {product.favoriteCount} </span>{" "}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default BestProducts;
