import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import App from "./App";

test("hiển thị trang đăng nhập khi chưa có phiên", async () => {
  window.history.replaceState({}, "", "/users");
  global.fetch = jest.fn().mockResolvedValue({ ok: false, text: async () => "Vui lòng đăng nhập" });
  render(<App />);
  expect(await screen.findByText("Chào mừng đến với ứng dụng chia sẻ ảnh")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Đăng ký" })).toBeInTheDocument();
  await waitFor(() => expect(window.location.pathname).toBe("/login"));
  expect(global.fetch).toHaveBeenCalledTimes(1);
});

test("từ danh sách mở hồ sơ, xem ảnh và tìm tác giả bình luận", async () => {
  window.history.replaceState({}, "", "/users");
  const ian = { _id: "1", first_name: "Ian", last_name: "Malcolm" };
  const ellen = { _id: "2", first_name: "Ellen", last_name: "Ripley" };
  const data = {
    "/admin/session": ellen,
    "/user/list": [ian, ellen],
    "/user/1": ian,
    "/user/2": ellen,
    "/photosOfUser/1": [{
      _id: "3", file_name: "malcolm1.jpg", date_time: "2026-01-01",
      comments: [{ _id: "4", user: ellen, comment: "Ảnh đẹp!", date_time: "2026-01-02" }],
    }],
  };
  global.fetch = jest.fn(async (url) => ({ ok: true, json: async () => data[url] }));
  render(<App />);
  fireEvent.click(await screen.findByRole("link", { name: "Ian Malcolm" }));
  fireEvent.click(await screen.findByRole("link", { name: "Xem ảnh" }));
  expect(await screen.findByAltText("Ảnh của Ian Malcolm")).toBeInTheDocument();
  const comment = screen.getByText(/Ảnh đẹp!/);
  fireEvent.click(within(comment).getByRole("link", { name: "Ellen Ripley" }));
  expect(await screen.findByRole("heading", { name: "Ellen Ripley" })).toBeInTheDocument();
});
