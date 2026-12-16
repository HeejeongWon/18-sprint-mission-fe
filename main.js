// < 파일 구조 >
// api.js: 공통 HTTP 요청, 상태 코드 확인, JSON 응답 처리
// services/ArticleService.js: 게시글 CRUD 함수 정의
// services/ProductService.js: 상품 CRUD 함수 정의
// main.js: 서비스 함수를 호출하고 결과와 오류를 출력
// 게시글 결과·오류는 .then()/.catch(), 상품은 async/await와 try/catch로 처리

// < 실행 흐름 >
// node main.js를 실행하면 게시글과 상품 API를 차례로 테스트
// 목록 조회 → 등록 → 단건 조회 → 수정 → 삭제 순으로 진행
// 등록 응답에 ID가 있을 때만, 해당 ID로 조회·수정·삭제를 실행.

//// =========== Article API 기능 확인 건  ===========
import {
  getArticleList,
  createArticle,
  getArticle,
  patchArticle,
  deleteArticle,
} from "./services/ArticleService.js";

const newArticle = {
  title: "게시글 테스트",
  content: "게시글 내용입니다",
  image: "https://example.com/article.jpg",
};

const articleChanges = { title: "수정된 제목" };

//  1. 게시글 목록 보기
await getArticleList()
  .then((data) => console.log("게시글 목록 조회 완료\n", data))
  .catch((error) => console.error("게시글 목록 조회 실패\n", error.message));

// 2. 신규 게시글 등록 & 게시글 ID 반환
const articleId = await createArticle(newArticle)
  .then((data) => {
    console.log("게시글 등록 완료\n", data);
    return data.id;
  })
  .catch((error) => console.error("게시글 등록 실패\n", error.message));

if (articleId != null) {  // articleId는 위의 신규게시글의 id를 사용
  // 3. 게시글 ID 입력 후 게시글 보기 실행
  await getArticle(articleId)
    .then((data) => console.log("게시글 조회 완료\n", data))
    .catch((error) => console.error("게시글 조회 실패\n", error.message));

  // 4. 게시글 수정
  await patchArticle(articleId, articleChanges)
    .then((data) => console.log("게시글 수정 완료\n", data))
    .catch((error) => console.error("게시글 수정 실패\n", error.message));

  // 5. 게시글 삭제
  await deleteArticle(articleId)
    .then((data) => console.log("게시글 삭제 완료\n", data))
    .catch((error) => console.error("게시글 삭제 실패\n", error.message));
}

////  =========== Product API 기능 확인 건  ===========
import {
  getProductList,
  createProduct,
  getProduct,
  patchProduct,
  deleteProduct,
} from "./services/ProductService.js";

// 등록할 신규 상품
const newProduct = {
  name: "테스트 등록 상품",
  description: "블라블라 상품 설명 입니다",
  price: 9990,
  tags: ["가방", "중고", "브랜드"],
  images: [
    "https://example.com/product1.jpg",
    "https://example.com/product2.jpg",
  ],
};

// 신규 생성된 상품 id로 상품 조회, 수정, 삭제 진행되게 테스트.
let productId;

// 수정할 상품 정보
const productChanges = { name: "[수정] 테스트 상품 이름" };

// 1. 상품 목록 조회
try {
  const data = await getProductList();
  console.log("상품 목록 조회 완료\n", data);
} catch (error) {
  console.error("상품 목록 조회 실패\n", error.message);
}

// 2. 상품 등록
try {
  const data = await createProduct(newProduct);
  productId = data.id;
  console.log("상품 등록 완료\n", data);
} catch (error) {
  console.error("상품 등록 실패\n", error.message);
}

if (productId != null) { // productId는 위의 신규등록상품의 id를 사용
  // 3. 상품 단건 조회.
  try {
    const data = await getProduct(productId);
    console.log("상품 조회 완료\n", data);
  } catch (error) {
    console.error("상품 조회 실패\n", error.message);
  }

  // 4. 상품 수정
  try {
    const data = await patchProduct(productId, productChanges);
    console.log("상품 수정 완료\n", data);
  } catch (error) {
    console.error("상품 수정 실패\n", error.message);
  }

  // 5. 상품 삭제
  try {
    const data = await deleteProduct(productId);
    console.log("상품 삭제 완료\n", data);
  } catch (error) {
    console.error("상품 삭제 실패\n", error.message);
  }
}
