import { useState } from "react";
import searchIcon from "../../assets/icons/search.svg";
import "./SearchForm.css";

function SearchForm({ onSearch }) {
  // 5. 검색창 입력 중인 값 *글자를 입력할 때마다 API를 호출하지 않고 Enter를 눌렀을 때만 검색하기 위해 따로.
  const [searchInput, setSearchInput] = useState("");

  // 5. 인풋창 입력 값 검색어로 전달.
  function handleSubmit(e) {
    e.preventDefault();
    onSearch(searchInput.trim());
  }

  return (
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
  );
}

export default SearchForm;
