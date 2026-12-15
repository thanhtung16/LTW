import { render, screen } from "@testing-library/react";
import App from "./App";

test("hiển thị danh sách người dùng", async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => [{ _id: "1", first_name: "Ian", last_name: "Malcolm" }] });
  render(<App />);
  expect(await screen.findByText("Ian Malcolm")).toBeInTheDocument();
});
