import "./App.css";
import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import TopBar from "./components/TopBar";
import UserDetail from "./components/UserDetail";
import UserList from "./components/UserList";
import UserPhotos from "./components/UserPhotos";
import UserComments from "./components/UserComments";
import LoginRegister from "./components/LoginRegister";
import fetchModel, { postModel } from "./lib/fetchModelData";

function AppContent() {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("Photo Sharing");
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();

  // Khi mở trang, kiểm tra xem người dùng đã đăng nhập chưa.
  useEffect(() => {
    fetchModel("/admin/session")
      .then((user) => setCurrentUser(user))
      .catch(() => setCurrentUser(null))
      .finally(() => setLoading(false));
  }, []);

  function handleLogin(user) {
    setCurrentUser(user);
    navigate("/users/" + user._id);
  }

  async function handleLogout() {
    try {
      await postModel("/admin/logout", {});
      setCurrentUser(null);
      setError("");
      setTitle("Photo Sharing");
      navigate("/login");
    } catch (problem) {
      setError(problem.message);
    }
  }

  // Tải lại ảnh và số đếm sau khi đăng ảnh hoặc bình luận thành công.
  function refreshPhotos() {
    setRefreshKey((key) => key + 1);
  }

  async function handleUpload(file) {
    const data = new FormData();
    data.append("uploadedphoto", file);
    try {
      await fetchModel("/photos/new", { method: "POST", body: data });
      refreshPhotos();
      setError("");
      navigate("/photos/" + currentUser._id);
    } catch (problem) {
      setError(problem.message);
    }
  }

  if (loading) {
    return <p id="loading">Loading...</p>;
  }

  if (!currentUser) {
    if (location.pathname !== "/login") {
      return <Navigate to="/login" replace />;
    }

    return (
      <div>
        <TopBar title="Photo Sharing" />
        <div id="page">
          <LoginRegister onLogin={handleLogin} />
        </div>
      </div>
    );
  }

  let pageTitle = title;
  if (location.pathname === "/users") {
    pageTitle = "Users";
  }

  return (
    <div>
      <TopBar currentUser={currentUser} title={pageTitle} onLogout={handleLogout} onUpload={handleUpload} />
      <div id="page">
        {error && <span>{error}</span>}
        <div id="layout">
          <UserList refreshKey={refreshKey} />
          <div id="content">
            <Routes>
              <Route path="/users" element={<p>Select a user to view their profile.</p>} />
              <Route path="/users/:userId" element={<UserDetail setTitle={setTitle} />} />
              <Route
                path="/comments/:userId"
                element={<UserComments setTitle={setTitle} />}
              />
              <Route
                path="/photos/:userId/:photoId?"
                element={<UserPhotos setTitle={setTitle} refreshKey={refreshKey} onRefresh={refreshPhotos} />}
              />
              <Route path="*" element={<Navigate to={"/users/" + currentUser._id} replace />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
