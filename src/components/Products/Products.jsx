import { useState, useEffect } from "react";
import { getProducts } from "../../api/products.js";
import ProductCard from "../ProductCard/ProductCard.jsx";
import Pagination from "../Pagination/Pagination.jsx";
import SearchForm from "../SearchForm/SearchForm.jsx";
import SortDropdown from "../SortDropdown/SortDropdown.jsx";

import "./Products.css";

function Products({ pageSize, page, setPage }) {
  // 2.판매 중인 상품 배열 상태
  const [products, setProducts] = useState([]);

  // 4. 정렬기준 상태
  const [orderBy, setOrderBy] = useState("recent");

  // 6. 검색에 사용될 키워드
  const [keyword, setKeyword] = useState("");

  // 9. 전체 상품 갯수 - 이걸 알아야 전체 페이지수 계산 가능
  const [totalCount, setTotalCount] = useState(0);
  // 10. 전체 페이지갯수
  const totalPages = Math.ceil(totalCount / pageSize); //소수점이하 올림처리한 숫자

  // 2.판매중인 상품 조회
  useEffect(() => {
    async function fetchProducts() {
      const data = await getProducts({
        page, // page: page 축약.
        pageSize, // pageSize: 10, 그대로 둬도되지만 const 따로 빼면 수정편리.
        orderBy, // orderBy: orderBy 의 축약. orderBy: "recent" 와 "favorite" 중에 변경되도록
        keyword, // keyword: keyword 축약.
      });
      setProducts(data.list); // 새로 받아온 현재페이지에서 표시할 상품 배열
      setTotalCount(data.totalCount); // 새로받아온 총 상품 갯수 ->페이지숫자에 영향.
    }
    fetchProducts();
  }, [page, pageSize, orderBy, keyword]);

  // 4. 드롭다운 상태
  function handleSortChange(value) {
    setOrderBy(value);
    setPage(1); // 아무 페이지에서 검색해도 검색 후 결과가 페이지 1에서 보여주게.
  }

  // 5. 상품 검색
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
