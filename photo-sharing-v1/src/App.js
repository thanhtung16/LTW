import "./App.css";
import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import TopBar from "./components/TopBar";
import UserDetail from "./components/UserDetail";
import UserList from "./components/UserList";
import UserPhotos from "./components/UserPhotos";
import LoginRegister from "./components/LoginRegister";
import fetchModel, { postModel } from "./lib/fetchModelData";

function AppContent() {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("Chia sẻ ảnh");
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
      setTitle("Chia sẻ ảnh");
      navigate("/login");
    } catch (problem) {
      setError(problem.message);
    }
  }

  async function handleUpload(file) {
    const data = new FormData();
    data.append("uploadedphoto", file);
    try {
      await fetchModel("/photos/new", { method: "POST", body: data });
      setRefreshKey(refreshKey + 1);
      setError("");
      navigate("/photos/" + currentUser._id);
    } catch (problem) {
      setError(problem.message);
    }
  }

  if (loading) {
    return <p className="loading">Đang tải...</p>;
  }

  if (!currentUser) {
    if (location.pathname !== "/login") {
      return <Navigate to="/login" replace />;
    }

    return (
      <div>
        <TopBar title="Chia sẻ ảnh" />
        <div className="main-content">
          <LoginRegister onLogin={handleLogin} />
        </div>
      </div>
    );
  }

  let pageTitle = title;
  if (location.pathname === "/users") {
    pageTitle = "Người dùng";
  }

  return (
    <div>
      <TopBar currentUser={currentUser} title={pageTitle} onLogout={handleLogout} onUpload={handleUpload} />
      <div className="main-content">
        {error && <p className="error">{error}</p>}
        <div className="layout">
          <div className="sidebar">
            <UserList />
          </div>
          <div className="content">
            <Routes>
              <Route path="/users" element={<p>Chọn một người để xem thông tin.</p>} />
              <Route path="/users/:userId" element={<UserDetail setTitle={setTitle} />} />
              <Route path="/photos/:userId" element={<UserPhotos setTitle={setTitle} refreshKey={refreshKey} />} />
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
