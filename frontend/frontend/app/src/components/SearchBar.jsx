import React, { useState, useEffect } from "react";
import styles from "../css/SearchBar.module.css";

/**
 * SearchBar Component
 * 
 * Database-ready search bar component with API integration hooks.
 * Features:
 * - Text input with search icon
 * - Dynamic suggestions from database/API
 * - Debounced search for performance
 * - Responsive design
 * - Keyboard support (Enter key to search)
 */
export default function SearchBar({ 
  placeholder = "Search for plants...", 
  onSearch = () => {}, 
  showSuggestions = true,
  variant = "default",
  // API integration props (ready for database connection)
  apiEndpoint = null, // e.g., "/api/plants/search"
  suggestionEndpoint = null, // e.g., "/api/plants/suggestions"
  debounceMs = 300 // Delay for API calls to prevent spam
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  
  // Fallback suggestions when no database is connected
  const fallbackSuggestions = [
    "Roses", "Sunflowers", "Tomatoes", "Basil", "Cacti", 
    "Ferns", "Lavender", "Mint", "Orchids", "Succulents"
  ];

  // API function to fetch suggestions from database
  const fetchSuggestions = async (query) => {
    if (!suggestionEndpoint) {
      // Use fallback suggestions if no API endpoint
      const filtered = fallbackSuggestions.filter(plant =>
        plant.toLowerCase().includes(query.toLowerCase())
      );
      setSuggestions(filtered);
      return;
    }

    try {
      setIsLoading(true);
      const response = await fetch(`${suggestionEndpoint}?q=${encodeURIComponent(query)}&limit=5`);
      const data = await response.json();
      
      // Assuming API returns: { suggestions: [{ name: "Rose", scientific_name: "Rosa" }, ...] }
      setSuggestions(data.suggestions || []);
    } catch (error) {
      console.error("Error fetching suggestions:", error);
      // Fallback to local suggestions on error
      setSuggestions(fallbackSuggestions.filter(plant =>
        plant.toLowerCase().includes(query.toLowerCase())
      ));
    } finally {
      setIsLoading(false);
    }
  };

  // Initialize suggestions on component mount
  useEffect(() => {
    // Set initial suggestions from fallback data
    setSuggestions(fallbackSuggestions);
  }, []);

  // Debounced effect to fetch suggestions from API (if available)
  useEffect(() => {
    if (searchQuery.length > 0 && suggestionEndpoint) {
      const timeoutId = setTimeout(() => {
        fetchSuggestions(searchQuery);
      }, debounceMs);

      return () => clearTimeout(timeoutId);
    }
    // Note: We don't clear suggestions here to allow real-time filtering
  }, [searchQuery, debounceMs, suggestionEndpoint]);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    
    // Show dropdown immediately when user starts typing
    if (showSuggestions) {
      setShowDropdown(value.length > 0);
    }
    
    // If no API endpoint, filter suggestions in real-time
    if (!suggestionEndpoint && value.length > 0) {
      const filtered = fallbackSuggestions.filter(plant =>
        plant.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered);
    } else if (!suggestionEndpoint && value.length === 0) {
      setSuggestions(fallbackSuggestions);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    // Call the parent component's onSearch function
    onSearch(searchQuery);
    setShowDropdown(false);

    // If API endpoint is provided, make the search call
    if (apiEndpoint) {
      try {
        setIsLoading(true);
        const response = await fetch(`${apiEndpoint}?q=${encodeURIComponent(searchQuery)}`);
        const data = await response.json();
        
        // The parent component will handle the search results
        console.log("Search results:", data);
      } catch (error) {
        console.error("Error performing search:", error);
      } finally {
        setIsLoading(false);
      }
    } else {
      // Development mode - just log the search
      console.log("Development search for:", searchQuery);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleSuggestionClick = (suggestion) => {
    // Handle both string suggestions (fallback) and object suggestions (from API)
    const suggestionText = typeof suggestion === 'string' ? suggestion : suggestion.name;
    setSearchQuery(suggestionText);
    setShowDropdown(false);
    onSearch(suggestionText);
  };

  // Filter suggestions in real-time based on user input
  const getDisplaySuggestions = () => {
    if (!suggestions.length) return [];
    
    // If user hasn't typed anything, show first 5 suggestions
    if (searchQuery.length === 0) {
      return suggestions.slice(0, 5);
    }
    
    // Filter suggestions based on what user is typing
    const filtered = suggestions.filter(suggestion => {
      const suggestionText = typeof suggestion === 'string' ? suggestion : suggestion.name;
      const query = searchQuery.toLowerCase();
      const text = suggestionText.toLowerCase();
      
      // Don't show exact matches and filter by contains
      return text !== query && text.includes(query);
    });
    
    return filtered.slice(0, 5);
  };

  return (
    <div className={`${styles.searchBarContainer} ${variant}`}>
      <div className={styles.searchBarWrapper}>
        <div className={styles.searchInputContainer}>
          <input
            type="text"
            className={styles.searchInput}
            placeholder={placeholder}
            value={searchQuery}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            onFocus={() => searchQuery.length > 0 && showSuggestions && setShowDropdown(true)}
            onBlur={() => setTimeout(() => setShowDropdown(false), 200)} // Delay to allow suggestion clicks
          />
          <button 
            className={styles.searchButton}
            onClick={handleSearch}
            aria-label="Search"
          >
            🔍
          </button>
        </div>
        
        {/* Suggestions Dropdown */}
        {showDropdown && (
          <div className={styles.searchSuggestions}>
            {isLoading ? (
              <div className={styles.searchSuggestionItem}>
                🔄 Loading suggestions...
              </div>
            ) : getDisplaySuggestions().length > 0 ? (
              getDisplaySuggestions().map((suggestion, index) => {
                const suggestionText = typeof suggestion === 'string' ? suggestion : suggestion.name;
                const scientificName = typeof suggestion === 'object' ? suggestion.scientific_name : null;
                
                return (
                  <div
                    key={index}
                    className={styles.searchSuggestionItem}
                    onClick={() => handleSuggestionClick(suggestion)}
                  >
                    🌱 {suggestionText}
                    {scientificName && (
                      <span className={styles.scientificName}>({scientificName})</span>
                    )}
                  </div>
                );
              })
            ) : searchQuery.length > 0 && !isLoading ? (
              <div className={styles.searchSuggestionItem}>
                ❌ No plants found matching "{searchQuery}"
              </div>
            ) : searchQuery.length === 0 ? (
              <div className={styles.searchSuggestionItem}>
                💡 Start typing to search for plants...
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}