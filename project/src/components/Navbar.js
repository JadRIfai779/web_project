import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="navbar">
   <Link to="/" className="logo">EasyTrack</Link>
  <div className="nav-links">
  <Link to='/'>Home</Link>
  <Link to="/features">Features</Link>
  <Link to='/about'>About</Link>
  <Link to="/contact">Contact</Link>
 </div>
    </div>
  );
}
