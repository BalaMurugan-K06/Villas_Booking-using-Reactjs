import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SearchBar.css';

const SearchBar = () => {
  const [searchData, setSearchData] = useState({
    destination: '',
    checkIn: '',
    checkOut: '',
    guests: 1
  });
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    setSearchData({
      ...searchData,
      [e.target.name]: e.target.value
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/results?destination=${searchData.destination}`);
  };

  return (
    <div className="search-bar">
      <form onSubmit={handleSearch} className="search-form">
        <div className="search-input-group">
          <div className="input-field">
            <label htmlFor="destination">Destination</label>
            <input
              type="text"
              id="destination"
              name="destination"
              placeholder="Where do you want to go?"
              value={searchData.destination}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="input-field">
            <label htmlFor="checkIn">Check-in</label>
            <input
              type="date"
              id="checkIn"
              name="checkIn"
              value={searchData.checkIn}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="input-field">
            <label htmlFor="checkOut">Check-out</label>
            <input
              type="date"
              id="checkOut"
              name="checkOut"
              value={searchData.checkOut}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="input-field">
            <label htmlFor="guests">Guests</label>
            <select
              id="guests"
              name="guests"
              value={searchData.guests}
              onChange={handleChange}
            >
              {[1, 2, 3, 4, 5, 6].map(num => (
                <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
              ))}
            </select>
          </div>
          
          <button type="submit" className="btn btn-primary search-btn">
            Search
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;