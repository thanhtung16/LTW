import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import fetchModel, { postModel } from "../../lib/fetchModelData";
import "./styles.css";

function PhotoCard({ photo, name, onComment }) {
  const [comment, setComment] = useState("");

  async function submitComment(event) {
    event.preventDefault();
    const saved = await onComment(photo._id, comment);
    if (saved) setComment("");
  }

  return (
    <article className="photo-card">
      <img src={`/images/${photo.file_name}`} alt={`Ảnh của ${name}`} />
      <p className="date">Đăng lúc {new Date(photo.date_time).toLocaleString("vi-VN")}</p>
      <h3>Bình luận</h3>
      {photo.comments.length === 0 && <p>Chưa có bình luận.</p>}
      {photo.comments.map((item) => (
        <div className="photo-comment" key={item._id}>
          <small>{new Date(item.date_time).toLocaleString("vi-VN")}</small>
          <p>
            {item.user && (
              <Link to={`/users/${item.user._id}`}>
                {item.user.first_name} {item.user.last_name}
              </Link>
            )}
            {item.user ? ": " : ""}{item.comment}
          </p>
        </div>
      ))}
      <form className="comment-form" onSubmit={submitComment}>
        <input aria-label="Thêm bình luận" placeholder="Viết bình luận"
          value={comment} onChange={(event) => setComment(event.target.value)} />
        <button type="submit" disabled={!comment.trim()}>Đăng</button>
      </form>
    </article>
  );
}

function UserPhotos({ setTitle, refreshKey }) {
  const { userId } = useParams();
  const [photos, setPhotos] = useState(null);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  async function loadPhotos() {
    try {
      const data = await fetchModel(`/photosOfUser/${userId}`);
      setPhotos(data);
      return true;
    } catch (problem) {
      setError(problem.message);
      return false;
    }
  }

  useEffect(() => {
    setPhotos(null);
    setError("");
    fetchModel(`/user/${userId}`)
      .then((user) => {
        const fullName = `${user.first_name} ${user.last_name}`;
        setName(fullName);
        setTitle(`Ảnh của ${fullName}`);
      })
      .catch((problem) => setError(problem.message));
    fetchModel(`/photosOfUser/${userId}`)
      .then(setPhotos)
      .catch((problem) => setError(problem.message));
  }, [userId, refreshKey, setTitle]);

  async function addComment(photoId, comment) {
    try {
      await postModel(`/commentsOfPhoto/${photoId}`, { comment });
      return await loadPhotos();
    } catch (problem) {
      setError(problem.message);
      return false;
    }
  }

  if (error) return <p className="error">{error}</p>;
  if (!photos) return <p>Đang tải...</p>;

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

export default UserPhotos;
