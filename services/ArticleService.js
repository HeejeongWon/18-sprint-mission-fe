import { request } from "../api.js";

export const getArticleList = ({
  page = 1,
  pageSize = 10,
  keyword = "",
} = {}) => {
  const SearchParams = new URLSearchParams({ page, pageSize, keyword });
  return request(`/articles?${SearchParams}`);
};
export const createArticle = (newArticle) =>
  request("/articles", { method: "POST", body: newArticle });

export const getArticle = (articleId) => request(`/articles/${articleId}`);

export const patchArticle = (articleId, changes) =>
  request(`/articles/${articleId}`, { method: "PATCH", body: changes });

export const deleteArticle = (articleId) =>
  request(`/articles/${articleId}`, { method: "DELETE" });
