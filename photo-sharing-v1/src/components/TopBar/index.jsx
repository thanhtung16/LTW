import React from "react";
import "./styles.css";

function TopBar({ currentUser, title, onLogout, onUpload }) {
  function handleFile(event) {
    const file = event.target.files[0];
    if (file) {
      onUpload(file);
      event.target.value = "";
    }
  }

  return (
    <div className="topbar">
      <b>Tùng</b>
      <span className="topbar-title">{title}</span>
      {!currentUser && <span>Vui lòng đăng nhập</span>}
      {currentUser && (
        <div className="topbar-actions">
          <span>Xin chào, {currentUser.first_name}</span>
          <label className="button">
            Thêm ảnh
            <input type="file" accept="image/*" hidden onChange={handleFile} />
          </label>
          <button onClick={onLogout}>Đăng xuất</button>
        </div>
      )}
    </div>
  );
}

export default TopBar;
