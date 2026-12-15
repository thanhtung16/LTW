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

  useEffect(() => {
    fetchModel("/admin/session")
      .then(setCurrentUser)
      .catch(() => setCurrentUser(null))
      .finally(() => setLoading(false));
  }, []);

  async function handleLogout() {
    try {
      await postModel("/admin/logout", {});
      setCurrentUser(null);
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
      navigate(`/photos/${currentUser._id}`);
    } catch (problem) {
      setError(problem.message);
    }
  }

  if (loading) return <p className="loading">Đang tải...</p>;

  return (
    <>
      <TopBar
        currentUser={currentUser}
        title={location.pathname === "/users" ? "Người dùng" : title}
        onLogout={handleLogout}
        onUpload={handleUpload}
      />
      <main className="main-content">
        {error && <p className="error">{error}</p>}
        {!currentUser ? (
          <>
            {location.pathname !== "/login" && <Navigate to="/login" replace />}
            <LoginRegister onLogin={(user) => {
              setCurrentUser(user);
              navigate(`/users/${user._id}`);
            }} />
          </>
        ) : (
          <div className="layout">
            <aside className="sidebar"><UserList /></aside>
            <section className="content">
              <Routes>
                <Route path="/users" element={<p>Chọn một người để xem thông tin.</p>} />
                <Route path="/users/:userId" element={<UserDetail setTitle={setTitle} />} />
                <Route path="/photos/:userId" element={<UserPhotos setTitle={setTitle} refreshKey={refreshKey} />} />
                <Route path="*" element={<Navigate to={`/users/${currentUser._id}`} replace />} />
              </Routes>
            </section>
          </div>
        )}
      </main>
    </>
  );
}

function App() {
  return <Router><AppContent /></Router>;
}

export default App;
