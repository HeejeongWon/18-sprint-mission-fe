import blankHeart from "../../assets/icons/blank_heart.svg";
import filledHeart from "../../assets/icons/filled_heart.svg";
import "./BestProducts.css";

function BestProducts({ bestProducts }) {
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
