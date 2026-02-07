import { Link } from "react-router-dom"
import "../css/Navbar.css"

function NavBar(){
    return(
        <nav className="navbar">
            <div className="navbar-barnd">
                <Link to="/">Movie App</Link>
            </div>
            <div className="navbar-links">
                <Link to="/" className="nav-link">Home</Link>
                 <Link to="/Favorite" className="nav-link">Favorite</Link>
            </div>
        </nav>
    )
}

export default NavBar;