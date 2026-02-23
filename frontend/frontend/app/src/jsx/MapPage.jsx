import React, { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import MapComponent from "./MapComponent";
import "../css/MapPage_Style.css";
import "../css/Master-Style.css";

function MapPage() {
  return (  
    <div>
        {/* Top Navigation Bar */}
        {/*src and href need updated*/}
        <div className="header_bar">
            <img src="src\assets\PlantPal_Logo.png" id="logo" alt="Plant Pal Logo" />
            <h1>
                <a href="#home">Home</a>
                <a href="#map">Map</a>
                <a href="#plants">Plants</a>
                <a href="#profile">Profile</a>
            </h1>
        </div>

        <div className="body">
            <div className="map-container">
                <MapComponent />
            </div>

            {/* Search Bar */}
            <div className="sidebar">
                <div className="input-box">
                    <label htmlFor="plant">Current Plant:</label>
                    <div id="search">
                        <input type="text" id="plant" placeholder="Plant of Your Dreams" />
                        <button type="submit">Search</button>
                    </div>
                </div>

                {/* Info Box */}
                <div className="info-box">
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
  );
}

export default MapPage;