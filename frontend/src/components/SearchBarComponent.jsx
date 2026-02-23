import React, { useState } from "react";
import styles from "../css/SearchBar.module.css";

function SearchBarComponent({
    onSearch,
    placeholder = "Search for a plant...",
}) {

    const [searchQuery, setSearchQuery] = useState(""); // stores user input from text box

    // activates search if enter is pressed
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const handleSearch = () => {
        console.log(`[SBC] Search initiated with query: [${searchQuery}]`); // debug

        // call parent component's onSearch function
        if (onSearch) onSearch(searchQuery);
    }

    return (
        <div className={styles.searchBarContainer}>
            <div className={styles.searchBarWrapper}>
                <div className={styles.searchInputContainer}>
                    <input
                        type="text"
                        className={styles.searchInput}
                        placeholder={placeholder}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)} // updates searchQuery value on every change
                        onKeyDown={handleKeyPress} // checks for enter being pressed (activates search)
                    />
                    <button 
                        className={styles.searchButton}
                        onClick={handleSearch} // activates search if magnifying glass is pressed
                    >
                        🔍
                    </button>
                </div>
            </div>
        </div>
    )
}

export default SearchBarComponent;