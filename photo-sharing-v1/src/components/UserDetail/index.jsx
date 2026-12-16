import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

function UserDetail({ setTitle }) {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  // Khi chọn người khác, userId thay đổi nên cần lấy lại thông tin.
  useEffect(() => {
    setUser(null);
    setError("");
    fetchModel("/user/" + userId)
      .then((data) => {
        setUser(data);
        setTitle(data.first_name + " " + data.last_name);
      })
      .catch((problem) => setError(problem.message));
  }, [userId, setTitle]);

  if (error) return <span>{error}</span>;
  if (!user) return <p>Loading...</p>;

  return (
    <div id="userDetail">
      <h2>{user.first_name} {user.last_name}</h2>
      <p><b>Location:</b> {user.location || "Not provided"}</p>
      <p><b>Occupation:</b> {user.occupation || "Not provided"}</p>
      <p><b>Description:</b> {user.description || "Not provided"}</p>
      <Link to={"/photos/" + user._id}>View Photos</Link>
    </div>
  );
}

export default UserDetail;
