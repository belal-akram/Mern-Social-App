import { useNavigate } from "react-router-dom";
import "./Home.css";


const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-left">
        <h1>Welcome to SocialApp</h1>
        <p>Share moments. Explore posts.</p>

        <div className="buttons">
          <button
            className="primary-btn"
            onClick={() => navigate("/feed")}
          >
            View Feed
          </button>

          <button
            className="secondary-btn"
            onClick={() => navigate("/create-post")}
          >
            Create Post
          </button>
        </div>
      </div>

      <div className="home-right">
       <img
  src="https://images.unsplash.com/photo-1611162618071-b39a2ec055fb"
  alt="social media"
  className="hero-image"
/>

      </div>
    </div>
  );
};

export default Home;
