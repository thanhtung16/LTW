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
    <div id="topBar">
      <b>Tùng</b>
      <p id="title">{title}</p>
      {!currentUser && <p>Please Login</p>}
      {currentUser && (
        <div>
          <p>Hi {currentUser.first_name}</p>
          <label>
            Add Photo
            <input type="file" accept="image/*" hidden onChange={handleFile} />
          </label>
          <button onClick={onLogout}>Logout</button>
        </div>
      )}
    </div>
  );
}

export default TopBar;
