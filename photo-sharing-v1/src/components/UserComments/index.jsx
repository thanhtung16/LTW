import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

function UserComments({ setTitle }) {
  const { userId } = useParams();
  const [name, setName] = useState("");
  const [comments, setComments] = useState([]);
  const [error, setError] = useState("");

  // Máy chủ đã lọc bình luận theo mã người viết.
  useEffect(() => {
    let active = true;
    setName("");
    setError("");
    fetchModel("/user/" + userId + "/comments")
      .then((data) => {
        if (!active) return;
        const fullName = data.user.first_name + " " + data.user.last_name;
        setName(fullName);
        setTitle("Comments by " + fullName);
        setComments(data.comments);
      })
      .catch((problem) => {
        if (active) setError(problem.message);
      });

    return () => {
      active = false;
    };
  }, [userId, setTitle]);

  if (error) return <span>{error}</span>;
  if (!name) return <p>Loading...</p>;

  return (
    <div id="userComments">
      <h2>Comments by {name} ({comments.length})</h2>
      {comments.length === 0 && <p>No comments yet.</p>}
      {comments.map((item) => (
        <Link key={item._id} to={"/photos/" + item.owner_id + "/" + item.photo_id}>
          <img src={"/images/" + item.file_name} alt="View original" />
          <div>
            <p>{item.comment}</p>
            <p>{new Date(item.date_time).toLocaleString("en-US")}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default UserComments;
