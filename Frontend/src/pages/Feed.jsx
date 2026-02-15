// import React, { useState,useEffect } from 'react'
// import axios from "axios"


// const Feed = () => {

//     const [ posts, setPosts ] = useState([
//         {
//             _id: "1",
//             image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
//             caption: "Beautiful scenery",
//         }
//     ])

//     useEffect(()=>{

//         axios.get("http://localhost:3000/posts")
//         .then((res)=>{

//             setPosts(res.data.posts)

//         })
        
//     },[])
    

//     return (

//         <section className='feed-section' >

//             {
//                 posts.length > 0 ? (
//                     posts.map((post) => (
//                         <div key={post._id} className='post-card' >
//                             <img src={post.image} alt={post.caption} />
//                             <p>{post.caption}</p>
//                         </div>
//                     ))
//                 ) : (
//                     <h1>No posts available</h1>
//                 )
//             }

//         </section>

//     )
// }

// export default Feed

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import "./Feed.css";

// const Feed = () => {
//   const [posts, setPosts] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost:3000/posts")
//       .then((res) => {
//         setPosts(res.data.posts);
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   }, []);

//   return (
//     <div className="feed-container">
//       {posts.length > 0 ? (
//         posts.map((post) => (
//           <div key={post._id} className="post-card">
            
//             {/* Header */}
//             <div className="post-header">
//               <img
//                 src="https://i.pravatar.cc/40"
//                 alt="avatar"
//                 className="avatar"
//               />
//               <span className="username">username</span>
//             </div>

//             {/* Post Image */}
//             <img
//               src={post.image}
//               alt={post.caption}
//               className="post-image"
//             />

//             {/* Action Buttons */}
//             <div className="post-actions">
//               <span className="icon">❤️</span>
//               <span className="icon">💬</span>
//               <span className="icon">➤</span>
//             </div>

//             {/* Caption */}
//             <div className="post-caption">
//               <span className="username">username </span>
//               {post.caption}
//             </div>
//           </div>
//         ))
//       ) : (
//         <h2 className="no-posts">No posts available</h2>
//       )}
//     </div>
//   );
// };

// export default Feed;

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { FaHeart, FaRegHeart, FaRegComment, FaPaperPlane } from "react-icons/fa";
// import "./Feed.css";

// const Feed = () => {
//   const [posts, setPosts] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost:3000/posts")
//       .then((res) => {
//         // Add like state locally
//         const updatedPosts = res.data.posts.map((post) => ({
//           ...post,
//           likes: Math.floor(Math.random() * 100) + 1, // random initial likes
//           liked: false,
//         }));
//         setPosts(updatedPosts);
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   }, []);

//   const handleLike = (id) => {
//     setPosts(
//       posts.map((post) =>
//         post._id === id
//           ? {
//               ...post,
//               liked: !post.liked,
//               likes: post.liked ? post.likes - 1 : post.likes + 1,
//             }
//           : post
//       )
//     );
//   };

//   return (
//     <div className="feed-container">
//       {posts.length > 0 ? (
//         posts.map((post) => (
//           <div key={post._id} className="post-card">
            
//             {/* Header */}
//             <div className="post-header">
//               <img
//                 src="https://i.pravatar.cc/40"
//                 alt="avatar"
//                 className="avatar"
//               />
//               <span className="username">username</span>
//             </div>

//             {/* Post Image */}
//             <img
//               src={
//                 typeof post.image === "string"
//                   ? post.image
//                   : post.image?.url
//               }
//               alt={post.caption}
//               className="post-image"
//               onDoubleClick={() => handleLike(post._id)} // double tap like
//             />

//             {/* Action Buttons */}
//             <div className="post-actions">
//               <span
//                 className="icon"
//                 onClick={() => handleLike(post._id)}
//               >
//                 {post.liked ? (
//                   <FaHeart size={22} color="red" />
//                 ) : (
//                   <FaRegHeart size={22} />
//                 )}
//               </span>

//               <FaRegComment size={22} className="icon" />
//               <FaPaperPlane size={20} className="icon" />
//             </div>

//             {/* Like Counter */}
//             <div className="like-count">
//               {post.likes} likes
//             </div>

//             {/* Caption */}
//             <div className="post-caption">
//               <span className="username">username </span>
//               {post.caption}
//             </div>
//           </div>
//         ))
//       ) : (
//         <h2 className="no-posts">No posts available</h2>
//       )}
//     </div>
//   );
// };

// export default Feed;

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { FaHeart, FaRegHeart, FaRegComment, FaPaperPlane } from "react-icons/fa";
// import "./Feed.css";

// const Feed = () => {
//   const [posts, setPosts] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost:3000/posts")
//       .then((res) => {
//         const updatedPosts = res.data.posts.map((post) => ({
//           ...post,
//           likes: post.likes || 0, // prevent NaN
//           liked: false,
//         }));

//         setPosts(updatedPosts);
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   }, []);

//   const handleLike = (id) => {
//     setPosts((prevPosts) =>
//       prevPosts.map((post) =>
//         post._id === id
//           ? {
//               ...post,
//               liked: !post.liked,
//               likes: post.liked
//                 ? (post.likes || 0) - 1
//                 : (post.likes || 0) + 1,
//             }
//           : post
//       )
//     );
//   };

//   return (
//     <div className="feed-container">
//       {posts.length > 0 ? (
//         posts.map((post) => {
//           const imageUrl =
//             typeof post.image === "string"
//               ? post.image
//               : post.image?.url;

//           return (
//             <div key={post._id} className="post-card">
              
//               {/* Header */}
//               <div className="post-header">
//                 <img
//                   src="https://i.pravatar.cc/40"
//                   alt="avatar"
//                   className="avatar"
//                 />
//                 <span className="username">username</span>
//               </div>

//               {/* Image */}
//               {imageUrl && (
//                 <img
//                   src={imageUrl}
//                   alt={post.caption}
//                   className="post-image"
//                   onDoubleClick={() => handleLike(post._id)}
//                 />
//               )}

//               {/* Actions */}
//               <div className="post-actions">
//                 <span
//                   className="icon"
//                   onClick={() => handleLike(post._id)}
//                 >
//                   {post.liked ? (
//                     <FaHeart size={22} color="red" />
//                   ) : (
//                     <FaRegHeart size={22} />
//                   )}
//                 </span>

//                 <FaRegComment size={22} className="icon" />
//                 <FaPaperPlane size={20} className="icon" />
//               </div>

//               {/* Like Counter with Grammar Fix */}
//               <div className="like-count">
//                 {post.likes} {post.likes === 1 ? "likes" : "like"}
//               </div>

//               {/* Caption */}
//               <div className="post-caption">
//                 <span className="username">username </span>
//                 {post.caption}
//               </div>
//             </div>
//           );
//         })
//       ) : (
//         <h2 className="no-posts">No posts available</h2>
//       )}
//     </div>
//   );
// };

// export default Feed;

import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaHeart, FaRegHeart, FaRegComment, FaPaperPlane } from "react-icons/fa";
import "./Feed.css";

const Feed = () => {
  const [posts, setPosts] = useState([]);

  // Generate random username
  const generateUsername = () => {
    const names = [
      "lucas.schmidt",
  "emma.rodriguez",
  "oliver.mueller",
  "sophie.laurent",
  "mateo.garcia",
  "isabella.rossi",
  "henrik.johansson",
  "anna.nowak",
  "leo.dubois",
  "marta.kowalska",
    ];
    return names[Math.floor(Math.random() * names.length)];
  };

  useEffect(() => {
    axios
      .get("http://localhost:3000/posts")
      .then((res) => {
        const updatedPosts = res.data.posts.map((post, index) => ({
          ...post,
          likes: post.likes || 0,
          liked: false,
          username: generateUsername(),
          avatar: `https://i.pravatar.cc/150?img=${index + 1}`




        }));

        setPosts(updatedPosts);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const handleLike = (id) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post._id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: post.liked
                ? (post.likes || 0) - 1
                : (post.likes || 0) + 1,
            }
          : post
      )
    );
  };

  return (
    <div className="feed-container">
      {posts.length > 0 ? (
        posts.map((post) => {
          const imageUrl =
            typeof post.image === "string"
              ? post.image
              : post.image?.url;

          return (
            <div key={post._id} className="post-card">
              
              {/* Header */}
              <div className="post-header">
                <img
                  src={post.avatar}
                  alt="avatar"
                  className="avatar"
                />
                <span className="username">{post.username}</span>
              </div>

              {/* Image */}
              {imageUrl && (
                <img
                  src={imageUrl}
                  alt={post.caption}
                  className="post-image"
                  onDoubleClick={() => handleLike(post._id)}
                />
              )}

              {/* Actions */}
              <div className="post-actions">
                <span
                  className="icon"
                  onClick={() => handleLike(post._id)}
                >
                  {post.liked ? (
                    <FaHeart size={22} color="red" />
                  ) : (
                    <FaRegHeart size={22} />
                  )}
                </span>

                <FaRegComment size={22} className="icon" />
                <FaPaperPlane size={20} className="icon" />
              </div>

              {/* Like Count */}
              <div className="like-count">
                {post.likes} {post.likes === 1 ? "likes" : "like"}
              </div>

              {/* Caption */}
              <div className="post-caption">
                <span className="username">{post.username} </span>
                {post.caption}
              </div>
            </div>
          );
        })
      ) : (
        <h2 className="no-posts">No posts available</h2>
      )}
    </div>
  );
};

export default Feed;

