import "./Pagination.css";

import arrowLeft from "../../assets/icons/arrow_left.svg";
import arrowRight from "../../assets/icons/arrow_right.svg";

function Pagination({ page, setPage, totalPages }) {
  //  페이지네이션 버튼 갯수
  const pageGroupSize = 5;

  // 페이지,그룹,첫페이지,마지막페이지 계산
  const pageGroup = Math.ceil(page / pageGroupSize);
  const startPage = (pageGroup - 1) * pageGroupSize + 1;
  const endPage = Math.min(pageGroup * pageGroupSize, totalPages);

  // 페이지 번호 배열 생성
  const pageNumbers = [];
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  return (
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
  );
}

export default Pagination;
