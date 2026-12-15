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
    <div id="thanhTren">
      <b>Tùng</b>
      <p id="tieuDe">{title}</p>
      {!currentUser && <p>Vui lòng đăng nhập</p>}
      {currentUser && (
        <div>
          <p>Xin chào, {currentUser.first_name}</p>
          <label>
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
