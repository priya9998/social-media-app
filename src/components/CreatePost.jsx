import { useState, useContext, useRef } from "react";
import { PostContext } from "../context/PostContext";
function CreatePost() {
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [title, setTitle] = useState("");
  const [preview, setPreview] = useState("");
  const { addPost } = useContext(PostContext);
  const fileRef = useRef(null);
  const handlePost = () => {
    console.log(image);
    if (!content.trim()) return;

    addPost(title, content, image);
    setContent("");
    setTitle("");
    setImage(null);
    setPreview("");
    fileRef.current.value = "";
  };
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onloadend = () => {
        setImage(reader.result);
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(reader.result);
    };
    reader.readAsDataURL(file);
  };
  return (
    <div className="create-post">
      <textarea
        placeholder="What's on your mind?"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <input
        className="title-input"
        type="text"
        placeholder="Post Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="file"
        ref={fileRef}
        accept="image/*"
        onChange={handleImageChange}
      />
      <br />
      {preview && <img src={preview} alt="preview" className="image-preview" />}
      <button className="post-btn" onClick={handlePost}>
        Post
      </button>
    </div>
  );
}
export default CreatePost;
