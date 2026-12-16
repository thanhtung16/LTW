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
    "/user/list?counts=true": {
      users: [
        { _id: "1", first_name: "Ian", last_name: "Malcolm", photoCount: 1, commentCount: 0 },
        { _id: "2", first_name: "Ellen", last_name: "Ripley", photoCount: 0, commentCount: 1 },
      ],
      totalPhotos: 1,
      totalComments: 1,
    },
    "/user/1": ian,
    "/user/2": ellen,
    "/user/1/comments": { user: ian, comments: [] },
    "/user/2/comments": {
      user: ellen,
      comments: [{
        _id: "4", comment: "Great photo!", date_time: "2026-01-02",
        photo_id: "3", owner_id: "1", file_name: "malcolm1.jpg",
      }],
    },
    "/photosOfUser/2": [],
    "/photosOfUser/1": [{
      _id: "3", file_name: "malcolm1.jpg", date_time: "2026-01-01",
      comments: [{ _id: "4", user: ellen, comment: "Great photo!", date_time: "2026-01-02" }],
    }],
  };
  data["/photosOfUser/1?photoId=3"] = data["/photosOfUser/1"];
  global.fetch = jest.fn(async (url) => ({ ok: true, json: async () => data[url] }));
  render(<App />);
  fireEvent.click(await screen.findByRole("link", { name: "Ian Malcolm" }));
  fireEvent.click(await screen.findByRole("link", { name: "View Photos" }));
  expect(await screen.findByAltText("Photo by Ian Malcolm")).toBeInTheDocument();
  expect(screen.getByText("Photos of Ian Malcolm (1)")).toBeInTheDocument();
  expect(screen.getByText("Comments (1)")).toBeInTheDocument();
  const comment = screen.getByText(/Great photo!/);
  fireEvent.click(within(comment).getByRole("link", { name: "Ellen Ripley" }));
  expect(await screen.findByRole("heading", { name: "Ellen Ripley" })).toBeInTheDocument();

  fireEvent.click(screen.getByRole("link", { name: "Photos uploaded: 0" }));
  expect(await screen.findByText("No photos yet.")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("link", { name: "Comments written: 0" }));
  expect(await screen.findByText("Comments by Ian Malcolm (0)")).toBeInTheDocument();

  fireEvent.click(screen.getByRole("link", { name: "Comments written: 1" }));
  expect(await screen.findByText("Comments by Ellen Ripley (1)")).toBeInTheDocument();
  fireEvent.click(screen.getByAltText("View original"));
  expect(await screen.findByAltText("Photo by Ian Malcolm")).toBeInTheDocument();
  expect(window.location.pathname).toBe("/photos/1/3");
  expect(screen.getByText("Comments (1)")).toBeInTheDocument();

  fireEvent.click(screen.getByRole("link", { name: "Photos uploaded: 1" }));
  expect(await screen.findByText("Photos of Ian Malcolm (1)")).toBeInTheDocument();
});

test("updates the author's counts after posting a comment and uploading a photo", async () => {
  window.history.replaceState({}, "", "/photos/1");
  const ian = { _id: "1", first_name: "Ian", last_name: "Malcolm" };
  const ellen = { _id: "2", first_name: "Ellen", last_name: "Ripley" };
  const comments = [];
  const uploads = [];

  global.fetch = jest.fn(async (url) => {
    if (url === "/commentsOfPhoto/3") {
      comments.push({ _id: "4", user: ellen, comment: "Hello!", date_time: "2026-01-02" });
    }
    if (url === "/photos/new") {
      uploads.push({ _id: "5", file_name: "new.jpg", date_time: "2026-01-03", comments: [] });
    }
    const data = {
      "/admin/session": ellen,
      "/user/1": ian,
      "/user/2": ellen,
      "/photosOfUser/1": [{ _id: "3", file_name: "ian.jpg", date_time: "2026-01-01", comments }],
      "/photosOfUser/2": uploads,
      "/user/list?counts=true": {
        users: [
          { ...ian, photoCount: 1, commentCount: 0 },
          { ...ellen, photoCount: uploads.length, commentCount: comments.length },
        ],
        totalPhotos: 1 + uploads.length,
        totalComments: comments.length,
      },
    };
    return { ok: true, json: async () => data[url] };
  });

  render(<App />);
  expect(await screen.findByText("Comments (0)")).toBeInTheDocument();
  const row = screen.getByRole("link", { name: "Ellen Ripley" }).closest("li");
  expect(within(row).getByLabelText("Comments written: 0")).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText("Add a comment"), { target: { value: "Hello!" } });
  fireEvent.click(screen.getByRole("button", { name: "Post" }));
  expect(await within(row).findByLabelText("Comments written: 1")).toBeInTheDocument();
  expect(await screen.findByText("Comments (1)")).toBeInTheDocument();
  expect(screen.getByText("Comments").parentElement).toHaveTextContent("Comments 1");

  const file = new File(["photo"], "new.jpg", { type: "image/jpeg" });
  fireEvent.change(screen.getByLabelText("Add Photo"), { target: { files: [file] } });
  expect(await screen.findByText("Photos of Ellen Ripley (1)")).toBeInTheDocument();
  expect(await within(row).findByLabelText("Photos uploaded: 1")).toBeInTheDocument();
  expect(screen.getByText("Photos").parentElement).toHaveTextContent("Photos 2");
});
