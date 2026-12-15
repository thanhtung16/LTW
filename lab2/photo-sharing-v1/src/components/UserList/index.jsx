import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

function UserList() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchModel("/user/list")
      .then(setUsers)
      .catch((problem) => setError(problem.message));
  }, []);

  return (
    <nav className="user-list">
      <h2>Người dùng</h2>
      {error && <p className="error">{error}</p>}
      <ul>
        {users.map((user) => (
          <li key={user._id}>
            <Link to={`/users/${user._id}`}>{user.first_name} {user.last_name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default UserList;
