import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import App from "./App";

test("shows the login page when there is no active session", async () => {
  window.history.replaceState({}, "", "/users");
  global.fetch = jest.fn().mockResolvedValue({ ok: false, text: async () => "Please Login" });
  render(<App />);
  expect(await screen.findByText("Welcome to Photo Sharing")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Register Me" })).toBeInTheDocument();
  await waitFor(() => expect(window.location.pathname).toBe("/login"));
  expect(global.fetch).toHaveBeenCalledTimes(1);
});

test("opens a profile, views photos and follows a comment author", async () => {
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
      comments: [{ _id: "4", user: ellen, comment: "Great photo!", date_time: "2026-01-02" }],
    }],
  };
  global.fetch = jest.fn(async (url) => ({ ok: true, json: async () => data[url] }));
  render(<App />);
  fireEvent.click(await screen.findByRole("link", { name: "Ian Malcolm" }));
  fireEvent.click(await screen.findByRole("link", { name: "View Photos" }));
  expect(await screen.findByAltText("Photo by Ian Malcolm")).toBeInTheDocument();
  const comment = screen.getByText(/Great photo!/);
  fireEvent.click(within(comment).getByRole("link", { name: "Ellen Ripley" }));
  expect(await screen.findByRole("heading", { name: "Ellen Ripley" })).toBeInTheDocument();
});
