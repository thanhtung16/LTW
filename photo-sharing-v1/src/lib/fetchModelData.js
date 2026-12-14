/**
 * fetchModel - Lấy dữ liệu từ máy chủ.
 *
 * @param {string} url      Đường dẫn cần gọi.
 *
 */
async function fetchModel(url, options = {}) {
  const response = await fetch(url, { credentials: "include", ...options });
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Yêu cầu không thành công (${response.status})`);
  }
  return response.json();
}

export function postModel(url, data) {
  return fetchModel(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export default fetchModel;
