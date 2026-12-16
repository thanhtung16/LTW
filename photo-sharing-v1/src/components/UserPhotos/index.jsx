import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import fetchModel, { postModel } from "../../lib/fetchModelData";
import "./styles.css";

function UserPhotos({ setTitle, refreshKey, onRefresh }) {
  const { userId, photoId } = useParams();
  let url = "/photosOfUser/" + userId;
  if (photoId) {
    url += "?photoId=" + photoId;
  }
  const [photos, setPhotos] = useState([]);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loadedUrl, setLoadedUrl] = useState(null);

  // Lấy lại ảnh khi chọn người khác, đăng ảnh hoặc thêm bình luận.
  useEffect(() => {
    let active = true;
    async function loadPhotos() {
      setError("");
      try {
        const user = await fetchModel("/user/" + userId);
        const data = await fetchModel(url);
        if (!active) return;

        const fullName = user.first_name + " " + user.last_name;
        setName(fullName);
        if (photoId) {
          setTitle("Photo by " + fullName);
        } else {
          setTitle("Photos of " + fullName);
        }
        setPhotos(data);
        setLoadedUrl(url);
      } catch (problem) {
        if (active) setError(problem.message);
      }
    }

    loadPhotos();
    // Bỏ qua kết quả cũ nếu người dùng đã đổi trang hoặc vừa gửi yêu cầu mới.
    return () => {
      active = false;
    };
  }, [userId, photoId, url, refreshKey, setTitle]);

  async function addComment(photoId, comment) {
    await postModel("/commentsOfPhoto/" + photoId, { comment: comment });
    onRefresh();
  }

  if (error) {
    return <span>{error}</span>;
  }
  if (loadedUrl !== url) {
    return <p>Loading...</p>;
  }

  return (
    <div id="userPhotos">
      {!photoId && <h2>Photos of {name} ({photos.length})</h2>}
      {photoId && <h2>Photo by {name}</h2>}
      {photoId && <p><Link to={"/photos/" + userId}>View all photos by {name}</Link></p>}
      {photos.length === 0 && <p>No photos yet.</p>}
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
    <div>
      <img src={"/images/" + photo.file_name} alt={"Photo by " + name} />
      <p>Posted on {new Date(photo.date_time).toLocaleString("en-US")}</p>

      <h3>Comments ({photo.comments.length})</h3>
      {photo.comments.length === 0 && <p>No comments yet.</p>}
      <ul>
        {photo.comments.map((item) => (
          <li key={item._id}>
            <p>{new Date(item.date_time).toLocaleString("en-US")}</p>
            {item.user && (
              <Link to={"/users/" + item.user._id}>
                {item.user.first_name} {item.user.last_name}
              </Link>
            )}
            {item.user && ": "}{item.comment}
          </li>
        ))}
      </ul>

      {error && <span>{error}</span>}
      <form onSubmit={submitComment}>
        <input
          aria-label="Add a comment"
          placeholder="Write a comment"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
        />
        <button type="submit" disabled={!comment.trim()}>Post</button>
      </form>
    </div>
  );
}

export default UserPhotos;
