import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "leaflet/dist/leaflet.css";
import styles from "../css/PlantCard.module.css";
import { useNavigate } from "react-router-dom";
import HeaderBar from "./HeaderBarComponent";
import Layout from "./Layout";
import SearchBar from "./SearchBar";

function PlantCard() {
  const navigate = useNavigate();
  const [selectedPlant, setSelectedPlant] = useState("");
  const [isStarred, setIsStarred] = useState(false);
  const [plantData, setPlantData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id } = useParams(); // from route like /plant/:id
  const plantId = Number(id) || 1;

  const toggleStar = () => setIsStarred((prev) => !prev);

  const handleSearch = (searchQuery) => {
    setSelectedPlant(searchQuery);
    console.log("Searching for plant:", searchQuery);
  };

  useEffect(() => {
    const fetchPlantData = async () => {
      try {
        const response = await fetch(`http://localhost:5175/api/plant-details-db/${plantId}`, {
          credentials: "include",
        });
        if (!response.ok) throw new Error("Failed to fetch plant data");
        const plant = await response.json();
        setPlantData(plant);
      } catch (err) {
        console.error("Error fetching plant:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPlantData();
  }, [plantId]);

  return (
    <>
      <HeaderBar />
      <Layout>
        <div className={styles.body}>
          <h1>{loading ? "Loading..." : plantData?.name || "Current Plant Name"}</h1>

          {error && <p style={{ color: "red" }}>Error: {error}</p>}

          <div className={styles.stomach}>
            <div className={styles.left}>
              <div className={styles.search}>
                  <div style={{ maxWidth: '400px' }}>
                      <SearchBar 
                          placeholder={plantData?.name || "Current Plant Name"}
                          onSearch={handleSearch}
                          showSuggestions={true}
                      />
                  </div>
              </div>

              <dl className={styles.plantFeatures}>
                <dt>Origin:</dt><dd>{plantData?.origin || "N/A"}</dd>
                <dt>Type:</dt><dd>{plantData?.type || "N/A"}</dd>
                <dt>Dimensions:</dt><dd>{plantData?.dimensions || "N/A"}</dd>
                <dt>Watering:</dt><dd>{plantData?.watering || "N/A"}</dd>
                <dt>Sunlight:</dt><dd>{plantData?.sunlight || "N/A"}</dd>
                <dt>Pruning Month:</dt><dd>{plantData?.pruning_month || "N/A"}</dd>
                <dt>Growth Rate:</dt><dd>{plantData?.growth_rate || "N/A"}</dd>
                <dt>Description:</dt><dd>{plantData?.description || "N/A"}</dd>
              </dl>
            </div>

            <div className={styles.right}>
              <img src={plantData?.thumbnail || 'src/assets/PlantPal_Logo.png'} alt='Plant Image' className={styles.image} />
              <button
                type="button"
                className={styles.button}
                onClick={toggleStar}
                aria-pressed={isStarred}
                title={isStarred ? "Unfavorite" : "Favorite"}
              >
                {isStarred ? "★" : "☆"}
              </button>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}

export default PlantCard;