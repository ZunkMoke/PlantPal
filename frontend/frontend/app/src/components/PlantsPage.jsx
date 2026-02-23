import { useNavigate, Link } from 'react-router-dom';
import HeaderBar from "./HeaderBarComponent";
import Layout from './Layout';

function PlantsPage() {
  const navigate = useNavigate();

  return (  
    <div>
        {/* top bar containing links to other pages */}
        <HeaderBar />

        <Layout>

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
        </Layout>
    </div>
  );
}

export default PlantsPage;