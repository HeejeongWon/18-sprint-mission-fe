import { useState, useEffect } from "react";
import { getProducts } from "../../api/products.js";

import blankHeart from "../../assets/icons/blank_heart.svg";
import filledHeart from "../../assets/icons/filled_heart.svg";
import searchIcon from "../../assets/icons/search.svg";
import arrowDown from "../../assets/icons/arrow_down.svg";
import arrowLeft from "../../assets/icons/arrow_left.svg";
import arrowRight from "../../assets/icons/arrow_right.svg";
import sortIcon from "../../assets/icons/sort.svg";
import "./Products.css";

function Products({ pageSize, page, setPage }) {
  // 2.판매 중인 상품 배열 상태
  const [products, setProducts] = useState([]);
  // 3. 드롭다운 토글 상태
  const [isSortOpen, setIsSortOpen] = useState(false);
  // 4. 정렬기준 상태
  const [orderBy, setOrderBy] = useState("recent");
  // 5. 검색창 입력 중인 값 *글자를 입력할 때마다 API를 호출하지 않고 Enter를 눌렀을 때만 검색하기 위해 따로.
  const [searchInput, setSearchInput] = useState("");
  // 6. 검색에 사용될 키워드
  const [keyword, setKeyword] = useState("");

  // 9. 전체 상품 갯수 - 이걸 알아야 전체 페이지수 계산 가능
  const [totalCount, setTotalCount] = useState(0);
  // 10. 전체 페이지갯수
  const totalPages = Math.ceil(totalCount / pageSize); //소수점이하 올림처리한 숫자
  // 11. 페이지네이션 버튼 갯수
  const pageGroupSize = 5;
  // 12. 페이지,그룹,첫페이지,마지막페이지 계산
  const pageGroup = Math.ceil(page / pageGroupSize);
  const startPage = (pageGroup - 1) * pageGroupSize + 1;
  const endPage = Math.min(pageGroup * pageGroupSize, totalPages);
  // 13. 페이지 번호 배열 생성
  const pageNumbers = [];
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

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

  // 3. 드롭다운 토글
  function handleSortToggle() {
    setIsSortOpen((prev) => !prev);
  }

  // 4. 드롭다운 상태
  function handleSortChange(value) {
    setOrderBy(value);
    setIsSortOpen(false); // 선택완료후 드롭다운 닫기
    setPage(1); // 아무 페이지에서 검색해도 검색 후 결과가 페이지 1에서 보여주게.
  }

  // 5. 상품 등록 버튼
  function handleSubmit(e) {
    e.preventDefault(); // 새창 열기 방지
    setKeyword(searchInput.trim()); //인풋창값을 공백제거후 키워드에 저장.
    setPage(1); // 아무 페이지에서 검색해도 검색 후 결과가 페이지 1에서 보여주게.
  }

  // 화면구성
  return (
    <section className="products">
      <div className="product-toolbar">
        <h2 className="section-title">판매 중인 상품</h2>
        <div className="product-controls">
          {/* 검색창 */}
          <form className="search-form" onSubmit={handleSubmit}>
            <img src={searchIcon} alt="" />
            <input
              type="search"
              placeholder="검색할 상품을 입력해주세요"
              className="product-search"
              value={searchInput} //검색창에 표시되는 값이 input의 value
              onChange={(e) => setSearchInput(e.target.value)} //변화발생한 이벤트의 객체 e 에다가 이벤트 발생한 타겟요소의 문자열 값을 state에 저장.
            />
          </form>

          {/* 등록버튼 */}
          <button className="post-product-button">상품 등록하기</button>

          {/* 정렬 드롭다운 */}
          <div className="sort-dropdown">
            <button
              type="button"
              className="sort-button"
              onClick={handleSortToggle}
              aria-expanded={isSortOpen}
              aria-label="상품정렬"
            >
              <span>{orderBy === "recent" ? "최신순" : "좋아요순"}</span>
              <img className="sort-arrow" src={arrowDown} alt="" />
              <img className="sort-mobile" src={sortIcon} alt="" />
            </button>

            {/* 드롭다운 목록 {조건 && (화면에 표시할 JSX)} */}
            {isSortOpen && (
              <ul className="sort-options">
                <li>
                  <button
                    type="button"
                    onClick={() => handleSortChange("recent")}
                  >
                    <span>최신순</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleSortChange("favorite")}
                  >
                    <span>좋아요순</span>
                  </button>
                </li>
              </ul>
            )}
          </div>
        </div>
      </div>
      <div className="product-list">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img
              className="product-image"
              src={product.images[0]}
              alt={product.name}
            />
            <div className="product-info">
              <h3 className="product-name"> {product.name} </h3>
              <p className="product-price">
                {product.price.toLocaleString("ko-KR")}원{" "}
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
      {/* 페이지네이션 */}

      <div className="pagination">
        {/* 이전페이지 버튼 */}
        <button
          type="button"
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        >
          <img src={arrowLeft} alt="이전 페이지" />
        </button>
        {/* 페이지 번호 배열 */}
        {pageNumbers.map((number) => (
          <button
            type="button"
            className={page === number ? "active" : ""}
            key={number}
            onClick={() => setPage(number)}
          >
            {number}
          </button>
        ))}
        {/* 다음페이지 버튼 */}
        <button
          type="button"
          onClick={() => setPage(page + 1)}
          disabled={page >= totalPages}
        >
          <img src={arrowRight} alt="다음 페이지" />
        </button>
      </div>
    </section>
  );
}

export default Products;
