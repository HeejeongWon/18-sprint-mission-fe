const BASE_URL = "https://panda-market-api-crud.vercel.app";

export const request = async (path, { method = "GET", body } = {}) => {
  const options = { method };

  if (body !== undefined) {
    options.headers = { "Content-Type": "application/json" };
    options.body = JSON.stringify(body);
  }

  const response = await fetch(`${BASE_URL}${path}`, options);

  if (!response.ok) {
    throw new Error(`HTTP 에러 ${response.status}`);
  }

  return response.json();
};
