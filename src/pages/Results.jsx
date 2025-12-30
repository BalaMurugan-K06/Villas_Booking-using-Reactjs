import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import FilterPanel from '../components/FilterPanel';
import DestinationCard from '../components/DestinationCard';
import { destinations } from '../data/destinations';
import './Results.css';

const Results = () => {
  const location = useLocation();
  const [filteredDestinations, setFilteredDestinations] = useState(destinations);
  const [filters, setFilters] = useState({
    priceRange: [0, 500],
    rating: 0,
    type: 'all',
    amenities: []
  });
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const query = params.get('destination') || '';
    setSearchQuery(query);
    filterDestinations(query, filters);
  }, [location.search, filters]);

  const filterDestinations = (query = '', filterOptions) => {
    let results = destinations;

    // Search filter
    if (query) {
      results = results.filter(dest =>
        dest.name.toLowerCase().includes(query.toLowerCase()) ||
        dest.location.toLowerCase().includes(query.toLowerCase())
      );
    }

    // Price filter
    results = results.filter(dest =>
      dest.price >= filterOptions.priceRange[0] &&
      dest.price <= filterOptions.priceRange[1]
    );

    // Rating filter
    if (filterOptions.rating > 0) {
      results = results.filter(dest => dest.rating >= filterOptions.rating);
    }

    // Type filter
    if (filterOptions.type !== 'all') {
      results = results.filter(dest => dest.type === filterOptions.type);
    }

    // Amenities filter
    if (filterOptions.amenities.length > 0) {
      results = results.filter(dest =>
        filterOptions.amenities.every(amenity =>
          dest.amenities.includes(amenity)
        )
      );
    }

    setFilteredDestinations(results);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="results-page">
      <div className="container">
        <div className="results-header">
          <h1>Search Results</h1>
          {searchQuery && (
            <p>Showing results for "{searchQuery}"</p>
          )}
          <p className="results-count">
            Found {filteredDestinations.length} destinations
          </p>
        </div>

        <div className="results-content">
          <div className="filters-column">
            <FilterPanel onFilterChange={handleFilterChange} />
          </div>

          <div className="results-column">
            {filteredDestinations.length === 0 ? (
              <div className="no-results">
                <h3>No destinations found</h3>
                <p>Try adjusting your search or filters</p>
              </div>
            ) : (
              <div className="results-grid">
                {filteredDestinations.map(destination => (
                  <DestinationCard 
                    key={destination.id} 
                    destination={destination} 
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;