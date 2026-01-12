import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Blood Finder</h2>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/find-blood">Find Blood</Link></li>
        <li><Link to="/become-donor">Become Donor</Link></li>
        <li><Link to="/blood-banks">Blood Banks</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}



export default Navbar;