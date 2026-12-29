import { useState } from "react";
import useProducts from "../../hooks/useProducts.js";
import ProductCard from "../ProductCard/ProductCard.jsx";
import Pagination from "../Pagination/Pagination.jsx";
import SearchForm from "../SearchForm/SearchForm.jsx";
import SortDropdown from "../SortDropdown/SortDropdown.jsx";

import "./Products.css";

function Products({ pageSize, page, setPage }) {
  // 1. 정렬기준 상태
  const [orderBy, setOrderBy] = useState("recent");

  // 2. 검색에 사용될 키워드
  const [keyword, setKeyword] = useState("");

  // 3. 판매 중인 상품 조회
  const { products, totalCount } = useProducts({
    page,
    pageSize,
    orderBy,
    keyword,
  });

  // 4. 전체 페이지갯수
  const totalPages = Math.ceil(totalCount / pageSize); //소수점이하 올림처리한 숫자

  // 5. 드롭다운 정렬변경
  function handleSortChange(value) {
    setOrderBy(value);
    setPage(1); // 아무 페이지에서 검색해도 검색 후 결과가 페이지 1에서 보여주게.
  }

  // 6. 상품 검색
  function handleSearch(value) {
    setKeyword(value); //인풋값을 키워드로
    setPage(1); // 아무 페이지에서 검색해도 검색 후 결과가 페이지 1에서 보여주게.
  }

  // 화면구성
  return (
    <section className="products">
      <div className="product-toolbar">
        <h2 className="section-title">판매 중인 상품</h2>
        <div className="product-controls">
          {/* 검색창 */}
          <SearchForm onSearch={handleSearch} />

          {/* 등록버튼 */}
          <button className="post-product-button">상품 등록하기</button>

          {/* 정렬 드롭다운 */}
          <SortDropdown orderBy={orderBy} onSortChange={handleSortChange} />
        </div>
      </div>
      <div className="product-list">
        {products.map((product) => (
          // 프로덕트카드 콤포넌트
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {/* 페이지네이션 */}
      <Pagination page={page} setPage={setPage} totalPages={totalPages} />
    </section>
  );
}

export default Products;
