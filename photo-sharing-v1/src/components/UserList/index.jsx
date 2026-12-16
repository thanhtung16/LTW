import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

function UserList({ refreshKey }) {
  const [users, setUsers] = useState(null);
  const [totalPhotos, setTotalPhotos] = useState(0);
  const [totalComments, setTotalComments] = useState(0);
  const [error, setError] = useState("");

  // Đếm lại khi có ảnh hoặc bình luận mới.
  useEffect(() => {
    let active = true;
    fetchModel("/user/list?counts=true")
      .then((data) => {
        if (!active) return;
        setError("");
        setUsers(data.users);
        setTotalPhotos(data.totalPhotos);
        setTotalComments(data.totalComments);
      })
      .catch((problem) => {
        if (active) setError(problem.message);
      });

    return () => {
      active = false;
    };
  }, [refreshKey]);

  if (!users) {
    return <div id="userList">{error || "Loading..."}</div>;
  }

  return (
    <div id="userList">
      <h2>Users</h2>
      <div id="totals">
        <p>Photos <b>{totalPhotos}</b></p>
        <p>Comments <b>{totalComments}</b></p>
      </div>
      {error && <span>{error}</span>}
      <ul>
        {users.map((user) => (
          <li key={user._id}>
            <Link to={"/users/" + user._id}>{user.first_name} {user.last_name}</Link>
            <Link to={"/photos/" + user._id} title="View photos" aria-label={"Photos uploaded: " + user.photoCount}>
              <b>{user.photoCount}</b>
            </Link>
            <Link to={"/comments/" + user._id} title="View comments" aria-label={"Comments written: " + user.commentCount}>
              <b>{user.commentCount}</b>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
