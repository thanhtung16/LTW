import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

function UserList() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  // Lấy danh sách một lần khi mở trang.
  useEffect(() => {
    fetchModel("/user/list")
      .then((data) => setUsers(data))
      .catch((problem) => setError(problem.message));
  }, []);

  return (
    <div className="user-list">
      <h2>Người dùng</h2>
      {error && <p className="error">{error}</p>}
      <ul>
        {users.map((user) => (
          <li key={user._id}>
            <Link to={"/users/" + user._id}>{user.first_name} {user.last_name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
