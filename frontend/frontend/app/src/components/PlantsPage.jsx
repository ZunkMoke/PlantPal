import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import HeaderBar from "./HeaderBarComponent";
import SearchBar from "./SearchBar";
import Layout from "./Layout";
import styles from "../css/PlantsPage.module.css";

function PlantsPage() {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPlants() {
      try {
        const response = await fetch(
          "http://localhost:5175/api/plant-collection",
          {
            credentials: "include",
            method: "GET",
          }
        );
        if (!response.ok) throw new Error("Failed to fetch plant data");
        const data = await response.json();
        setPlants(data);
      } catch (err) {
        console.error("Error fetching plants:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPlants();
  }, []);

  if (loading) return <p>Loading plants...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <>
      <HeaderBar />
      <Layout>
        <div className={styles.body}>
          <h1>Search Plants</h1>

          <div className={styles.search}>
            <div style={{ maxWidth: "400px" }}>
              <SearchBar
                placeholder="Search for plants..."
                onSearch={() => {}}
                showSuggestions={true}
              />
            </div>
          </div>
          <div className={styles.plantGrid}>
            {plants.map((plant) => (
              <div key={plant.id} className={styles.plantCard}>
                <img
                  src={
                    plant.image !== "Unknown" ? plant.image : "/placeholder.png"
                  }
                  alt="No Image Provided"
                  className={styles.plantImg}
                />
                <p>Name: {plant.name}</p>
                <p>Family: {plant.family}</p>
              </div>
            ))}
          </div>
        </div>
      </Layout>
    </>
  );
}

export default PlantsPage;
