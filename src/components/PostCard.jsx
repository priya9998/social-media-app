import { useState } from "react";
function PostCard({ post, handleLike, handleDelete, addComment, handleEdit }) {
  const [comment, setComment] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(post.content);

  const handleComment = () => {
    console.log(post);
    if (!comment.trim()) return;

    addComment(post.id, comment);
    setComment("");
  };
  const saveEdit = () => {
    handleEdit(post.id, editText);
    setIsEditing(false);
  };
  return (
    <div className="post-card">
      <h3>{post.name}</h3>

      {isEditing ? (
        <input value={editText} onChange={(e) => setEditText(e.target.value)} />
      ) : (
        <p>{post.content}</p>
      )}
      <div className="actions">
        <button onClick={() => handleLike(post.id)}>❤️{post.likes}</button>
        <button onClick={() => handleDelete(post.id)}> 🗑️ Delete</button>
        <button onClick={() => setIsEditing(true)}>✏️ Edit</button>
        {isEditing && <button onClick={saveEdit}>Save</button>}
        <input
          type="text"
          placeholder="Add comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <button onClick={handleComment}>Add Comment</button>
        {post.comments?.map((comment, index) => (
          <p key={index}>💬 {comment}</p>
        ))}
      </div>
    </div>
  );
}
export default PostCard;
