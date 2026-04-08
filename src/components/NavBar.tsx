import { Link } from "react-router-dom";
import "../css/NavBar.css";

export default function NavBar(){
    return <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/cart">Cart</Link>
    </nav>
}