import { request } from "../api.js";

export const getProductList = ({
  page = 1,
  pageSize = 10,
  keyword = "",
} = {}) => {
  const SearchParams = new URLSearchParams({ page, pageSize, keyword });
  return request(`/products?${SearchParams}`);
};
export const createProduct = (newProduct) =>
  request("/products", { method: "POST", body: newProduct });

export const getProduct = (productId) => request(`/products/${productId}`);

export const patchProduct = (productId, changes) =>
  request(`/products/${productId}`, { method: "PATCH", body: changes });

export const deleteProduct = (productId) =>
  request(`/products/${productId}`, { method: "DELETE" });
