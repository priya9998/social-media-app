import PostCard from "./PostCard";

function Feed({ posts, handleLike, handleDelete, addComment, handleEdit }) {
  return (
    <div>
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          handleLike={handleLike}
          handleDelete={handleDelete}
          addComment={addComment}
          handleEdit={handleEdit}
        />
      ))}
    </div>
  );
}
export default Feed;
