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

  if (error) return <p className="error">{error}</p>;
  if (!user) return <p>Đang tải...</p>;

  return (
    <div className="user-detail">
      <h2>{user.first_name} {user.last_name}</h2>
      <p><b>Địa điểm:</b> {user.location || "Chưa cập nhật"}</p>
      <p><b>Nghề nghiệp:</b> {user.occupation || "Chưa cập nhật"}</p>
      <p><b>Giới thiệu:</b> {user.description || "Chưa cập nhật"}</p>
      <Link className="button" to={"/photos/" + user._id}>Xem ảnh</Link>
    </div>
  );
}

export default UserDetail;
