import React, { useEffect, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import MapComponent from "./MapComponent";
import styles from "../css/MapPage_Style.module.css";
import { useNavigate } from "react-router-dom";
import HeaderBar from "./HeaderBarComponent";
import Layout from "./Layout";
import SearchBar from "./SearchBar";

function MapPage() {
  const navigate = useNavigate();
  const [selectedPlant, setSelectedPlant] = useState("");

  const handleSearch = (searchQuery) => {
    setSelectedPlant(searchQuery);
    console.log("Searching for plant:", searchQuery);
  };

  return (
    <>
      <HeaderBar />
      <Layout>
        <div className={styles.body}>
          <div className={styles.mapContainer}>
            <MapComponent />
          </div>

          <div className={styles.sidebar}>
            <div className={styles.inputBox}>
              <label htmlFor="plant">Current Plant:</label>
              <div className={styles.searchContainer}>
                <SearchBar
                  placeholder="Plant of Your Dreams"
                  onSearch={handleSearch}
                  showSuggestions={true}
                />
              </div>

              <div className={styles.infoBox}>
                {selectedPlant && (
                  <>
                    <p style={{ fontWeight: "bold" }}>Selected Plant:</p>
                    <p>{selectedPlant}</p>
                  </>
                )}

                <p style={{ fontWeight: "bold" }}>Climate Range:</p>
                <p>Details about the climate in selected area will appear here.</p>

                <p style={{ fontWeight: "bold" }}>Humidity:</p>
                <p>Details about the humidity in selected area will appear here.</p>

                <p style={{ fontWeight: "bold" }}>Status at [zip]:</p>
                <p>Display growth level at the zip from profile info</p>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}

export default MapPage;
