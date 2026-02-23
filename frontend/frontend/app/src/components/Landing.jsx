import React, { useState } from "react";
import styles from "../css/LandingPage_Style.module.css";
import PlantPal_Logo from "../assets/PlantPal_Logo.png";
import { useNavigate } from "react-router-dom";
import HeaderBar from "./HeaderBarComponent";
import Layout from "./Layout";

export default function LandingPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const handleAccountNavigation = () => {
    navigate('/account');
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    console.log("Searching for:", query);
    // You could navigate to the plants page with the search query
    // navigate(`/plants?search=${encodeURIComponent(query)}`);
  };

 /* const handleMapNavigation = () => {
    navigate('/map');
  }
  const handlePlantsNavigation = () => {
    navigate('/plants');
  } */
  return (
    <>
      {/* top bar containing links to other pages */}
      <HeaderBar />
      <Layout>
        
        {/* text above explanation box */}
        <div className={styles.body}>
          <div className={styles.container2}>
            <h1>Welcome to Plant Pal!</h1>
            <p>Here you can learn about different plants and when to grow them.</p>
          </div>

          <div className={styles.info_box}>
            <div className={styles.info_section}>
              <h2>MAP</h2>
              <p>- Shows you where in the US a selected plant grows best in.</p>
            </div>
            <div className={styles.info_section}>
              <h2>PLANTS</h2>
              <p>- Allows you to search for plants, look at their info, and save them as a favorite.</p>
            </div>
            <div className={styles.info_section}>
              <h2>PROFILE</h2>
              <p>- Displays information including your location and favorite plants.</p>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}
