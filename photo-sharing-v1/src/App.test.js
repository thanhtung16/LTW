import { render, screen } from "@testing-library/react";
import App from "./App";

test("hiển thị trang đăng nhập khi chưa có phiên", async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: false, text: async () => "Vui lòng đăng nhập" });
  render(<App />);
  expect(await screen.findByText("Chào mừng đến với ứng dụng chia sẻ ảnh")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Đăng ký" })).toBeInTheDocument();
});
