import { useState } from "react";
import { useContext } from "react";
import { PostContext } from "../context/PostContext";
import CreatePost from "../components/CreatePost";

function Home() {
  const {
    posts,
    addPost,
    addComment,
    handleLike,
    handleDelete,
    handleEdit,
    toggleBookmark,
    deleteComment,
  } = useContext(PostContext);
  const [comment, setComment] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(true);
  return (
    <>
      <div className={darkMode ? "dark" : "light"}>
        <CreatePost addPost={addPost} />

        <input
          className="search-input"
          type="text"
          placeholder="Search Posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
        <h1 className="home-title">Home Page</h1>
        <h2 className="total-posts">Total Posts:{posts.length}</h2>
        {posts.length === 0 ? (
          <div className="empty-state">
            <h2>No Posts Yet</h2>
            <p>Create your first post!</p>
          </div>
        ) : (
          posts
            .filter(
              (post) =>
                post.content.toLowerCase().includes(search.toLowerCase()) ||
                post.name.toLowerCase().includes(search.toLowerCase()),
            )
            .map((post) => (
              <div key={post.id} className="post-card">
                <h3>{post.title}</h3>
                {editingId === post.id ? (
                  <>
                    <img src={post.image} alt="" className="post-image" />
                    <input
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                    />
                    <button
                      onClick={() => {
                        handleEdit(post.id, editText);
                        setEditingId(null);
                      }}
                    >
                      Save
                    </button>
                  </>
                ) : (
                  <>
                    <img src={post.image} alt="" className="post-image" />
                    <p>{post.content}</p>
                  </>
                )}
                <p className="time">🕒 {post.time}</p>
                <p>❤️ {post.likes}</p>
                <div className="actions">
                  <button
                    onClick={() => handleLike(post.id)}
                    disabled={post.liked}
                  >
                    {post.liked ? "Liked ❤️" : "Like"}
                  </button>
                  <button onClick={() => handleDelete(post.id)}>Delete</button>

                  <button onClick={() => toggleBookmark(post.id)}>
                    {post.bookmarked ? "⭐ Saved" : "☆ Save"}
                  </button>
                </div>
                <button
                  onClick={() => {
                    setEditingId(post.id);
                    setEditText(post.content);
                  }}
                >
                  Edit
                </button>
                <div className="comment-section">
                  <input
                    className="comment-input"
                    type="text"
                    placeholder="Add Comment"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                  />
                  <button
                    className="comment-button"
                    onClick={() => {
                      addComment(post.id, comment);
                      setComment("");
                    }}
                  >
                    Add Comment
                  </button>
                </div>
                {post.comments?.map((comment, index) => (
                  <p className="comment" key={index}>
                    💬 {comment}
                    <button onClick={() => deleteComment(post.id, index)}>
                      ❌
                    </button>
                  </p>
                ))}
              </div>
            ))
        )}
      </div>
    </>
  );
}
export default Home;
