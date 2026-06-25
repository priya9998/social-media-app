import { useContext } from "react";
import { PostContext } from "../context/PostContext";
import profilePic from "../assets/profile.jpg";

function Profile() {
  const { posts } = useContext(PostContext);

  const totalLikes = posts.reduce((total, post) => total + post.likes, 0);

  const totalComments = posts.reduce(
    (total, post) => total + post.comments.length,
    0,
  );
  const savedPosts = posts.filter((post) => post.bookmarked);
  return (
    <div className="profile-page">
      <h1 className="profile-title">Profile Page</h1>
      <div className="profile-card">
        <img src={profilePic} alt="Profile" className="profile-image" />
        <h2>Riya</h2>
        <div className="stats-container">
          <div className="stat-card">
            <h3>{posts.length}</h3>
            <p>Posts</p>
          </div>
          <div className="stat-card">
            <h3>{totalLikes}</h3>
            <p>Likes</p>
          </div>
          <div className="stat-card">
            <h3>{savedPosts.length}</h3>
            <p>Saved</p>
          </div>
          <div className="stat-card">
            <h3>{totalComments}</h3>
            <p>Comments</p>
          </div>
        </div>
      </div>
      <h3>Saved Posts</h3>
      {savedPosts.map((post) => (
        <div className="saved-post-card" key={post.id}>
          <h4>{post.title}</h4>
          <p>{post.content}</p>
        </div>
      ))}
      <h3>Recent Posts</h3>

      {posts.slice(0, 3).map((post) => (
        <div key={post.id} className="recent-post">
          <p>{post.content}</p>
          <small>{post.time}</small>
        </div>
      ))}
    </div>
  );
}
export default Profile;
