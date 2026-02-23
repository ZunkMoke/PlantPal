import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import HeaderBar from "./HeaderBarComponent";
import SearchBar from "./SearchBar";
import Layout from "./Layout";
import styles from '../css/PlantsPage.module.css';

function PlantsPage() {
  const navigate = useNavigate();
  const [selectedPlant, setSelectedPlant] = useState("");

  const handleSearch = (searchQuery) => {
    setSelectedPlant(searchQuery);
    console.log("Searching for plant:", searchQuery);
    // Here you would typically filter the plants or perform search-related actions
  };

  return (  
    <>
        {/* top bar containing links to other pages */}
        <HeaderBar />

        <Layout>
            <div className={styles.body}>
                <h1>Search Plants</h1>

                <div className={styles.search}>
                    <div style={{ maxWidth: '400px' }}>
                        <SearchBar 
                            placeholder="Search for plants..."
                            onSearch={handleSearch}
                            showSuggestions={true}
                        />
                    </div>
                </div>

                {/* has no functionality yet, needs to be connected to backend and links needs to be updated */}
                <div className={styles.displayPlants}>
                    <table>
                        <tr>
                            <td>
                                <Link to="/plantcard">
                                    <img src='src\assets\PlantPal_Logo.png' alt='' class='' />
                                    <h2>Plant Name</h2>
                                </Link>
                            </td>
                            <td>
                                <Link to="/plantcard">
                                    <img src='src\assets\PlantPal_Logo.png' alt='' class='' />
                                    <h2>Plant Name</h2>
                                </Link>
                            </td>
                            <td>
                                <Link to="/plantcard">
                                    <img src='src\assets\PlantPal_Logo.png' alt='' class='' />
                                    <h2>Plant Name</h2>
                                </Link>
                            </td>
                            <td>
                                <Link to="/plantcard">
                                    <img src='src\assets\PlantPal_Logo.png' alt='' class='' />
                                    <h2>Plant Name</h2>
                                </Link>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <Link to="/plantcard">
                                    <img src='src\assets\PlantPal_Logo.png' alt='' class='' />
                                    <h2>Plant Name</h2>
                                </Link>
                            </td>
                            <td>
                                <Link to="/plantcard">
                                    <img src='src\assets\PlantPal_Logo.png' alt='' class='' />
                                    <h2>Plant Name</h2>
                                </Link>
                            </td>
                            <td>
                                <Link to="/plantcard">
                                    <img src='src\assets\PlantPal_Logo.png' alt='' class='' />
                                    <h2>Plant Name</h2>
                                </Link>
                            </td>
                            <td>
                                <Link to="/plantcard">
                                    <img src='src\assets\PlantPal_Logo.png' alt='' class='' />
                                    <h2>Plant Name</h2>
                                </Link>
                            </td>
                        </tr>
                    </table>
                </div>
            </div>
        </Layout>
    </>
  );
}

export default PlantsPage;