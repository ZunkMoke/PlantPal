import React, { useState } from 'react';
import './PlantInfo.css'; // Optional: for styling

const PlantInfo = () => {
  const [isFavorite, setIsFavorite] = useState(false);

  const handleClick = (label) => {
    alert(`You clicked on: ${label}`);
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
    alert(isFavorite ? 'Removed from favorites' : 'Marked as favorite');
  };

  return (
    <div className="plant-info-container">
      <nav className="nav-menu">
        {['HOME', 'MAP', 'PLANTS', 'PROFILE'].map((item) => (
          <button key={item} onClick={() => handleClick(item)}>{item}</button>
        ))}
      </nav>

      <h2 onClick={() => handleClick('PLANT INFO')}>PLANT INFO</h2>

      <div className="search-bar" onClick={() => handleClick('Search: Devil\'s Potato')}>
        🔍 <input type="text" value="Devil's Potato" readOnly />
      </div>

      <div className="info-section">
        <div className="info-box">
          <ul>
            <li onClick={() => handleClick('Grows in: Florida')}>Grows in: Florida</li>
            <li onClick={() => handleClick('Time of Year: Summer')}>Time of Year: Summer</li>
            <li onClick={() => handleClick('Climate: Tropical')}>Climate: Tropical</li>
            <li onClick={() => handleClick('Soil: Sandy/Limestone')}>Soil: Sandy/Limestone</li>
          </ul>
          <button onClick={toggleFavorite}>
            {isFavorite ? '★ Favorited' : '☆ Mark as Favorite'}
          </button>
        </div>

        <div className="plant-image" onClick={() => handleClick('Plant Image')}>
          <img
            src="https://example.com/devils-potato.jpg"
            alt="Devil's Potato"
            style={{ maxWidth: '100%', borderRadius: '8px' }}
          />
        </div>
      </div>
    </div>
  );
};

export default PlantInfo;
