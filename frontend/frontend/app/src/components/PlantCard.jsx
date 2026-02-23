import React, { useEffect, useState } from "react";
import "leaflet/dist/leaflet.css";
import styles from "../css/PlantCard.module.css";
import { useNavigate } from "react-router-dom";
import HeaderBar from "./HeaderBarComponent";
import Layout from "./Layout";
import SearchBar from "./SearchBar";

function PlantCard() {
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
          <h1>Current Plant Name</h1>

          <div className={styles.stomach}>
            <div className={styles.left}>
              <div className={styles.search}>
                  <div style={{ maxWidth: '400px' }}>
                      <SearchBar 
                          placeholder="Current Plant Name"
                          onSearch={handleSearch}
                          showSuggestions={true}
                      />
                  </div>
              </div>

              <dl className={styles.plantFeatures}>
                <dt>Scientific name:</dt><dd>Monstera deliciosa</dd>
                <dt>Origin:</dt><dd>Central America</dd>
                <dt>Type:</dt><dd>Tree</dd>
                <dt>Dimensions:</dt><dd>Up to 10 feet</dd>
                <dt>Cycle:</dt><dd>Perennial</dd>
                <dt>Watering:</dt><dd>Every 7-10 days</dd>
                <dt>Sunlight:</dt><dd>Full Sun</dd>
                <dt>Pruning Month:</dt><dd>March</dd>
                <dt>Growth Rate:</dt><dd>Fast</dd>
                <dt>Care Level:</dt><dd>Medium</dd>
                <dt>Description:</dt><dd>A popular houseplant known for its large, split leaves.</dd>
              </dl>
            </div>

            <div className={styles.right}>
              <img src='src\assets\PlantPal_Logo.png' alt='' className={styles.image} />

              <button className={styles.button}>Save Plant</button>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}

export default PlantCard;