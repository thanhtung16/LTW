import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import fetchModel, { postModel } from "../../lib/fetchModelData";
import "./styles.css";

function UserPhotos({ setTitle, refreshKey }) {
  const { userId } = useParams();
  const [photos, setPhotos] = useState([]);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // Lấy tên người dùng và danh sách ảnh của họ.
  useEffect(() => {
    async function loadPhotos() {
      setLoading(true);
      setError("");
      try {
        const user = await fetchModel("/user/" + userId);
        const fullName = user.first_name + " " + user.last_name;
        setName(fullName);
        setTitle("Ảnh của " + fullName);

        const data = await fetchModel("/photosOfUser/" + userId);
        setPhotos(data);
      } catch (problem) {
        setError(problem.message);
      }
      setLoading(false);
    }

    loadPhotos();
  }, [userId, refreshKey, setTitle]);

  // Sau khi đăng bình luận, lấy lại danh sách ảnh có bình luận mới.
  async function addComment(photoId, comment) {
    await postModel("/commentsOfPhoto/" + photoId, { comment: comment });
    const data = await fetchModel("/photosOfUser/" + userId);
    setPhotos(data);
  }

  if (loading) {
    return <p>Đang tải...</p>;
  }
  if (error) {
    return <p className="error">{error}</p>;
  }

  return (
    <div className="user-photos">
      <h2>Ảnh của {name}</h2>
      {photos.length === 0 && <p>Chưa có ảnh.</p>}
      {photos.map((photo) => (
        <PhotoCard key={photo._id} photo={photo} name={name} onComment={addComment} />
      ))}
    </div>
  );
}

// Mỗi ảnh có một ô nhập bình luận riêng.
function PhotoCard({ photo, name, onComment }) {
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");

  async function submitComment(event) {
    event.preventDefault();
    setError("");
    try {
      await onComment(photo._id, comment);
      setComment("");
    } catch (problem) {
      setError(problem.message);
    }
  }

  return (
    <div className="photo-card">
      <img src={"/images/" + photo.file_name} alt={"Ảnh của " + name} />
      <p className="date">Đăng lúc {new Date(photo.date_time).toLocaleString("vi-VN")}</p>

      <h3>Bình luận</h3>
      {photo.comments.length === 0 && <p>Chưa có bình luận.</p>}
      {photo.comments.map((item) => (
        <div className="photo-comment" key={item._id}>
          <p className="date">{new Date(item.date_time).toLocaleString("vi-VN")}</p>
          <p>
            {item.user && (
              <Link to={"/users/" + item.user._id}>
                {item.user.first_name} {item.user.last_name}
              </Link>
            )}
            {item.user && ": "}{item.comment}
          </p>
        </div>
      ))}

      {error && <p className="error">{error}</p>}
      <form className="comment-form" onSubmit={submitComment}>
        <input
          aria-label="Thêm bình luận"
          placeholder="Viết bình luận"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
        />
        <button type="submit" disabled={!comment.trim()}>Đăng</button>
      </form>
    </div>
  );
}

export default UserPhotos;
