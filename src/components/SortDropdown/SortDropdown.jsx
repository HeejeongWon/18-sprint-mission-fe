import { useState } from "react";
import sortIcon from "../../assets/icons/sort.svg";
import arrowDown from "../../assets/icons/arrow_down.svg";

import "./SortDropdown.css";

function SortDropdown({ orderBy, onSortChange }) {
  // 3. 드롭다운 토글 상태
  const [isSortOpen, setIsSortOpen] = useState(false);

  // 3. 드롭다운 토글
  function handleSortToggle() {
    setIsSortOpen((prev) => !prev);
  }

  // 4. 드롭다운 토글
  function handleSortChange(value) {
    onSortChange(value);
    setIsSortOpen(false);
  }

  return (
    <div className="sort-dropdown">
      {/* 정렬 버튼 */}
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
      {/* 정렬 드롭다운 */}
      {isSortOpen && (
        <ul className="sort-options">
          <li>
            <button type="button" onClick={() => handleSortChange("recent")}>
              <span>최신순</span>
            </button>
          </li>
          <li>
            <button type="button" onClick={() => handleSortChange("favorite")}>
              <span>좋아요순</span>
            </button>
          </li>
        </ul>
      )}
    </div>
  );
}

export default SortDropdown;
