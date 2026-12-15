import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import TopBar from "./components/TopBar";
import UserList from "./components/UserList";
import UserDetail from "./components/UserDetail";
import UserPhotos from "./components/UserPhotos";
import "./App.css";

function App() {
  const [title, setTitle] = useState("Người dùng");

  return (
    <BrowserRouter>
      <TopBar title={title} />
      <main className="main-content">
        <aside className="sidebar">
          <UserList />
        </aside>
        <section className="content">
          <Routes>
            <Route path="/users" element={<p>Chọn một người để xem thông tin.</p>} />
            <Route path="/users/:userId" element={<UserDetail setTitle={setTitle} />} />
            <Route path="/photos/:userId" element={<UserPhotos setTitle={setTitle} />} />
            <Route path="*" element={<Navigate to="/users" replace />} />
          </Routes>
        </section>
      </main>
    </BrowserRouter>
  );
}

export default App;
