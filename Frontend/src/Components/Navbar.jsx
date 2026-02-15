import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2 className="logo">SocialApp</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/feed">Feed</Link>
        <Link to="/create-post">Create Post</Link>
      </div>

      <div className="profile-icon">👤</div>
    </nav>
  );
};

export default Navbar;
