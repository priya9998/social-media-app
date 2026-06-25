import { createContext, useState, useEffect } from "react";

export const PostContext = createContext();

function PostProvider({ children }) {
  const [posts, setPosts] = useState(() => {
    const savedPosts = localStorage.getItem("posts");

    return savedPosts
      ? JSON.parse(savedPosts)
      : [
          {
            id: Date.now(),
            name: "Riya",
            content: "Learning React",
            likes: 0,
            liked: false,
            comments: [],
            time: new Date().toLocaleString(),
          },
        ];
  });
  const addPost = (title, content, image) => {
    console.log("IMAGE RECEIVED", image);
    const newPost = {
      id: Date.now(),
      title,
      content,
      image,
      likes: 0,
      liked: false,
      bookmarked: false,
      comments: [],
      time: new Date().toLocaleString(),
    };
    console.log("NEW POST:", newPost);
    setPosts([...posts, newPost]);
  };
  const addComment = (id, comment) => {
    const updatedPosts = posts.map((post) =>
      post.id === id
        ? {
            ...post,
            comments: [...post.comments, comment],
          }
        : post,
    );
    setPosts(updatedPosts);
  };
  const handleLike = (id) => {
    const updatedPosts = posts.map((post) =>
      post.id === id && !post.liked
        ? { ...post, likes: post.likes + 1, liked: true }
        : post,
    );
    setPosts(updatedPosts);
  };
  const handleDelete = (id) => {
    const updatedPosts = posts.filter((post) => post.id !== id);
    setPosts(updatedPosts);
  };
  const deleteComment = (postId, commentIndex) => {
    const updatedPosts = posts.map((post) =>
      post.id === postId
        ? {
            ...post,
            comments: post.comments.filter(
              (_, index) => index !== commentIndex,
            ),
          }
        : post,
    );
    setPosts(updatedPosts);
  };
  const handleEdit = (id, newContent) => {
    const updatedPosts = posts.map((post) =>
      post.id === id ? { ...post, content: newContent } : post,
    );
    setPosts(updatedPosts);
  };
  const toggleBookmark = (id) => {
    const updatedPosts = posts.map((post) =>
      post.id === id ? { ...post, bookmarked: !post.bookmarked } : post,
    );
    setPosts(updatedPosts);
  };

  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(posts));
  }, [posts]);
  return (
    <PostContext.Provider
      value={{
        posts,
        setPosts,
        addPost,
        addComment,
        handleLike,
        handleDelete,
        handleEdit,
        toggleBookmark,
        deleteComment,
      }}
    >
      {children}
    </PostContext.Provider>
  );
}
export default PostProvider;
