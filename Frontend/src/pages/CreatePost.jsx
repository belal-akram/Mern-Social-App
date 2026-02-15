// import React from 'react'
// import axios from "axios"
// import { useNavigate } from "react-router-dom"
// import "./CreatePost.css";



// const CreatePost = () => {

//     const navigate = useNavigate()

//     const handleSubmit = async (e) => {
//         e.preventDefault()


//         const formData = new FormData(e.target)

//         axios.post("http://localhost:3000/create-post", formData)
//             .then((res) => {

//                 navigate("/feed")

//             })
//             .catch((err) => {
//                 console.log(err)
//                 alert("Error creating post")
//             })


//     }

//     return (
//         <section className='create-post-section' >
//             <h1>Create post</h1>

//             <form onSubmit={handleSubmit} >

//                 <input type="file" name="image" accept="image/*" />
//                 <input type="text" name='caption' placeholder='Enter caption' required />
//                 <button type='submit' >Submit</button>

//             </form>

//         </section>
//     )
// }

// export default CreatePost


import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./CreatePost.css";

const CreatePost = () => {
  const navigate = useNavigate();
  const [preview, setPreview] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("image", e.target.image.files[0]);
      formData.append("caption", e.target.caption.value);

      await axios.post("http://localhost:3000/create-post", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      navigate("/feed");
    } catch (err) {
      console.log(err);
      alert("Error creating post");
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h2 className="title">Create New Post</h2>

        <form onSubmit={handleSubmit}>
          <label className="upload-label">Upload Image</label>

          <div className="upload-box">
            <input
              type="file"
              name="image"
              accept="image/*"
              id="fileInput"
              hidden
              required
              onChange={handleImageChange}
            />

            <label htmlFor="fileInput" className="upload-content">
              {preview ? (
                <img src={preview} alt="preview" className="preview-image" />
              ) : (
                <>
                  <div className="upload-icon">⬆</div>
                  <p>
                    <span className="click-text">Click to upload</span> or drag
                    and drop
                  </p>
                  <small>PNG, JPG, GIF up to 10MB</small>
                </>
              )}
            </label>
          </div>

          <label className="caption-label">Caption</label>

          <textarea
            name="caption"
            className="caption-input"
            placeholder="Write a caption..."
            required
          ></textarea>

          <button type="submit" className="submit-btn">
            Share Post
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreatePost;
