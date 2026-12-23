import blankHeart from "../../assets/icons/blank_heart.svg";
import filledHeart from "../../assets/icons/filled_heart.svg";
import "./ProductCard.css";

function ProductCard({ product }) {
  return (
    <div className="product-card">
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
          <span> {product.favoriteCount} </span>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
