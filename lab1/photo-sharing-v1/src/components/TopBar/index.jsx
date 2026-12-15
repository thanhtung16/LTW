import React from "react";
import { useLocation } from "react-router-dom";
import "./styles.css";

function TopBar({ title }) {
  const location = useLocation();

  return (
    <header className="topbar">
      <strong>Tùng</strong>
      <span>{location.pathname === "/users" ? "Người dùng" : title}</span>
    </header>
  );
}

export default TopBar;
