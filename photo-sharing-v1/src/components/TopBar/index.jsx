import React from "react";
import "./styles.css";

function TopBar({ currentUser, title, onLogout, onUpload }) {
  return (
    <header className="topbar">
      <strong>Tung</strong>
      <span className="topbar-title">{title}</span>
      {currentUser ? (
        <div className="topbar-actions">
          <span>Xin chào, {currentUser.first_name}</span>
          <label className="button">
            Thêm ảnh
            <input type="file" accept="image/*" hidden
              onChange={(event) => {
                if (event.target.files[0]) onUpload(event.target.files[0]);
                event.target.value = "";
              }} />
          </label>
          <button type="button" onClick={onLogout}>Đăng xuất</button>
        </div>
      ) : <span>Vui lòng đăng nhập</span>}
    </header>
  );
}

export default TopBar;
