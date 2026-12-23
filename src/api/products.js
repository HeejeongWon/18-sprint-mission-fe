// 전체 구조.
// products.js
// │  getProducts()로 API 요청
// ↓
// App.jsx
// │  useState로 상품 데이터 저장
// │  useEffect로 상품 데이터 요청
// │  map()으로 상품 반복 출력

const BASE_URL = "https://panda-market-api.vercel.app";

// 상품 목록 조회 함수 정의 async로.
export async function getProducts({
  page = 1,
  pageSize = 10,
  orderBy = "recent",
  keyword = "",
} = {}) {
  // 쿼리스트링 생성 정의.
  const query = new URLSearchParams({
    page,
    pageSize,
    orderBy,
    keyword,
  });

  // 서버에 쿼리 추가한 주소로 페치 요청하고 기다려서 응답받기
  const response = await fetch(`${BASE_URL}/products?${query}`);

  // 응답 못받을 시 오류 처리
  if (!response.ok) {
    throw new Error("상품 목록을 불러오지 못했습니다.");
  }

  // 응답 받으면 json 데이터로 변환하고 기다리고 데이터 반환
  return response.json();
}

export async function getProduct(productId) {
  const response = await fetch(`${BASE_URL}/products/${productId}`);

  if (!response.ok) {
    throw new Error("상품을 불러오지 못했습니다.");
  }

  return response.json();
}

export async function postProduct(data) {
  // 서버에 쿼리 추가한 주소로 페치 요청하고 기다려서 응답받기
  const response = await fetch(`${BASE_URL}/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("상품을 등록하지 못했습니다.");
  }

  return response.json();
}

export async function patchProduct(productId, data) {
  // 서버에 쿼리 추가한 주소로 페치 요청하고 기다려서 응답받기
  const response = await fetch(`${BASE_URL}/products/${productId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("상품을 수정하지 못했습니다.");
  }

  return response.json();
}

export async function deleteProduct(productId) {
  // 서버에 쿼리 추가한 주소로 페치 요청하고 기다려서 응답받기
  const response = await fetch(`${BASE_URL}/products/${productId}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("상품을 삭제하지 못했습니다.");
  }

  return response.json();
}
