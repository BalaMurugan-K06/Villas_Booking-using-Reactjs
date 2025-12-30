import React, { useState } from 'react';
import './FilterPanel.css';

const FilterPanel = ({ onFilterChange }) => {
  const [filters, setFilters] = useState({
    priceRange: [0, 500],
    rating: 0,
    type: 'all',
    amenities: []
  });

  const amenitiesOptions = [
    'WiFi', 'Pool', 'Gym', 'Spa', 'Parking', 'Breakfast', 'Air Conditioning'
  ];

  const typeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'hotel', label: 'Hotels' },
    { value: 'villa', label: 'Villas' },
    { value: 'apartment', label: 'Apartments' },
    { value: 'resort', label: 'Resorts' }
  ];

  const handlePriceChange = (e) => {
    const value = parseInt(e.target.value);
    const newFilters = {
      ...filters,
      priceRange: [0, value]
    };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleRatingChange = (rating) => {
    const newFilters = { ...filters, rating };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleTypeChange = (type) => {
    const newFilters = { ...filters, type };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleAmenityChange = (amenity) => {
    const newAmenities = filters.amenities.includes(amenity)
      ? filters.amenities.filter(a => a !== amenity)
      : [...filters.amenities, amenity];
    
    const newFilters = { ...filters, amenities: newAmenities };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <div className="filter-panel">
      <h3 className="filter-title">Filters</h3>
      
      <div className="filter-section">
        <h4>Price Range</h4>
        <div className="price-slider">
          <input
            type="range"
            min="0"
            max="500"
            value={filters.priceRange[1]}
            onChange={handlePriceChange}
            className="slider"
          />
          <div className="price-display">
            <span>$0</span>
            <span>${filters.priceRange[1]}</span>
          </div>
        </div>
      </div>
      
      <div className="filter-section">
        <h4>Minimum Rating</h4>
        <div className="rating-filter">
          {[5, 4, 3, 2, 1].map(rating => (
            <button
              key={rating}
              className={`rating-btn ${filters.rating === rating ? 'active' : ''}`}
              onClick={() => handleRatingChange(rating)}
            >
              ⭐ {rating}+
            </button>
          ))}
        </div>
      </div>
      
      <div className="filter-section">
        <h4>Accommodation Type</h4>
        <div className="type-filter">
          {typeOptions.map(type => (
            <button
              key={type.value}
              className={`type-btn ${filters.type === type.value ? 'active' : ''}`}
              onClick={() => handleTypeChange(type.value)}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>
      
      <div className="filter-section">
        <h4>Amenities</h4>
        <div className="amenities-filter">
          {amenitiesOptions.map(amenity => (
            <label key={amenity} className="amenity-checkbox">
              <input
                type="checkbox"
                checked={filters.amenities.includes(amenity)}
                onChange={() => handleAmenityChange(amenity)}
              />
              <span>{amenity}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;