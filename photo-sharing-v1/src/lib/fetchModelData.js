// Gọi máy chủ và đọc dữ liệu trả về.
async function fetchModel(url, options = {}) {
  let response;
  try {
    response = await fetch(url, options);
  } catch (error) {
    throw new Error("Không kết nối được với máy chủ.");
  }

  if (!response.ok) {
    const message = await response.text();
    if (message.startsWith("Proxy error")) {
      throw new Error("Không kết nối được với máy chủ. Hãy kiểm tra cổng 8081.");
    }
    throw new Error(message || "Không thể lấy dữ liệu.");
  }
  return response.json();
}

// Gửi dữ liệu dạng JSON, ví dụ khi đăng ký hoặc đăng bình luận.
export function postModel(url, data) {
  return fetchModel(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export default fetchModel;
