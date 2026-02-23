import React, { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import MapComponent from "./MapComponent";
import styles from "../css/MapPage_Style.module.css";
import { useNavigate, Link } from 'react-router-dom';
import HeaderBar from "./HeaderBarComponent";

function MapPage() {
  const navigate = useNavigate();

  return (  
    <>
        {/* Top Navigation Bar */}
        <HeaderBar />

        <div className={styles.body}>
            <div className={styles.mapContainer}>
                <MapComponent />
            </div>

            {/* Search Bar */}
            <div className={styles.sidebar}>
                <div className={styles.inputBox}>
                    <label htmlFor="plant">Current Plant:</label>
                    <div className={styles.search}>
                        <input type="text" id="plant" placeholder="Plant of Your Dreams" />
                        <button type="submit">Search</button>
                    </div>
                </div>

                {/* Info Box */}
                <div className={styles.infoBox}>
                    <p style={{ fontWeight: "bold" }}>Climate Range:</p>
                    <p>Details about the climate in selected area will appear here.</p>

                    <p style={{ fontWeight: "bold" }}>Humidity:</p>
                    <p>Details about the humidity in selected area will appear here.</p>

                    <p style={{ fontWeight: "bold" }}>Status at [zip]:</p>
                    <p>Display growth level at the zip from profile info</p>
                </div>
            </div>
        </div>
    </>
  );
}

export default MapPage;