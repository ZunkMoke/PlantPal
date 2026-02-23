import "../css/Master-Style.css";
import { useNavigate, Link } from 'react-router-dom';

function PlantsPage() {
  const navigate = useNavigate();

  return (  
    <div>
        {/* Top Navigation Bar */}
        <div className="header_bar">
            <img src="src\assets\PlantPal_Logo.png" id="logo" alt="Plant Pal Logo" />
            <h1>
                <Link to="/landing">Home</Link>
                <Link to="/map">Map</Link>
                <Link to="/plants">Plants</Link>
                <Link to="/account">Profile</Link>
            </h1>
        </div>

        <div className="body">
            <h1>Plant Info</h1>

            <div id="search">
                <input type="text" id="plant" placeholder="Type in plant here..." />
                <button type="submit">Search</button>
            </div>

            {/* has no functionality yet, needs to be connected to backend and links needs to be updated */}
            <div className="display-plants">
                <table>
                    <tr>
                        <td>
                            <Link to="/map">
                                <img src='src\assets\PlantPal_Logo.png' alt='' class='' />
                                <h2>Plant Name</h2>
                            </Link>
                        </td>
                        <td>
                            <Link to="/map">
                                <img src='src\assets\PlantPal_Logo.png' alt='' class='' />
                                <h2>Plant Name</h2>
                            </Link>
                        </td>
                        <td>
                            <Link to="/map">
                                <img src='src\assets\PlantPal_Logo.png' alt='' class='' />
                                <h2>Plant Name</h2>
                            </Link>
                        </td>
                        <td>
                           <Link to="/map">
                                <img src='src\assets\PlantPal_Logo.png' alt='' class='' />
                                <h2>Plant Name</h2>
                            </Link>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <Link to="/map">
                                <img src='src\assets\PlantPal_Logo.png' alt='' class='' />
                                <h2>Plant Name</h2>
                            </Link>
                        </td>
                        <td>
                            <Link to="/map">
                                <img src='src\assets\PlantPal_Logo.png' alt='' class='' />
                                <h2>Plant Name</h2>
                            </Link>
                        </td>
                        <td>
                            <Link to="/map">
                                <img src='src\assets\PlantPal_Logo.png' alt='' class='' />
                                <h2>Plant Name</h2>
                            </Link>
                        </td>
                        <td>
                            <Link to="/map">
                                <img src='src\assets\PlantPal_Logo.png' alt='' class='' />
                                <h2>Plant Name</h2>
                            </Link>
                        </td>
                    </tr>
                </table>
            </div>
        </div>
    </div>
  );
}

export default PlantsPage;