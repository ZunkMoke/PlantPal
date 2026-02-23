import { Link } from 'react-router-dom';
import PlantPal_Logo from "../assets/PlantPal_Logo.png"
import "../css/Master-Style.css";

function HeaderBar() {
    return (
        <div className="header_bar">
            <img src={PlantPal_Logo} id="logo" alt="Plant Pal Logo" />
            <h1>
                <Link to="/landing">Home</Link>
                <span className="header_spacing">|</span>
                <Link to="/map">Map</Link>
                <span className="header_spacing">|</span>
                <Link to="/plants">Plants</Link>
                <span className="header_spacing">|</span>
                <Link to="/account">Profile</Link>
            </h1>
        </div>
    );
}


export default HeaderBar;