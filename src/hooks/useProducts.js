import { useState, useEffect } from "react";
import { getProducts } from "../api/products.js";

function useProducts({ page, pageSize, orderBy, keyword }) {
  const [products, setProducts] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  //  상품 조회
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

  //  조회결과 반환
  return { products, totalCount };
}

export default useProducts;
