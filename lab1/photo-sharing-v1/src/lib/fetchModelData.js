async function fetchModel(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Không tải được dữ liệu.");
  }
  return response.json();
}

export default fetchModel;
