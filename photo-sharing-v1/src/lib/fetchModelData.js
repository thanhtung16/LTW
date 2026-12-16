// Gọi máy chủ và đọc dữ liệu trả về.
async function fetchModel(url, options = {}) {
  let response;
  try {
    response = await fetch(url, options);
  } catch (error) {
    throw new Error("Cannot connect to the server.");
  }

  if (!response.ok) {
    const message = await response.text();
    if (message.startsWith("Proxy error")) {
      throw new Error("Cannot connect to the server. Check that it is running on port 8081.");
    }
    throw new Error(message || "Could not load data.");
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
