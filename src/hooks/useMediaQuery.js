import { useState, useEffect } from "react";

// window.matchMedia() 미디어 쿼리 조건을 확인할 수 있게 해주는 자바스크립트 메서드로 브라우저에서 자체제공.
// useMediaQuery 내가 만든 커스텀훅 이름. 다른이름도 가능하나 최대한 semantic한 이름 권장.
// .matches 브라우저가 제공하는 객체속성으로 해당 조건이 일치하는 지를 불리언값으로 반환함.
function useMediaQuery(query) {
  // 1. 최초 화면상태 저장한다.
  const [isMatch, setIsMatch] = useState(
    () => window.matchMedia(query).matches,
  );

  useEffect(() => {
    // 2. 검사할 미디어 쿼리를 준비한다.
    const media = window.matchMedia(query);
    // 3. 조건 충족 여부가 바뀌면 상태를 변경한다.
    media.onchange = (e) => {
      setIsMatch(e.matches);
    };
    // 4. 이후 감지를 해지한다.
    return () => {
      media.onchange = null;
    };
  }, [query]);

  // 5. 현재 조건 충족 여부를 반환한다.
  return isMatch;
}

export default useMediaQuery;
