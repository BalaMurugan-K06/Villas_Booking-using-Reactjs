import React from 'react';
import { Link } from 'react-router-dom';
import './DestinationCard.css';

const DestinationCard = ({ destination }) => {
  const { id, name, location, price, rating, image, description } = destination;

  return (
    <div className="destination-card">
      <div className="card-image">
        <img src={image} alt={name} />
        <div className="card-rating">
          ⭐ {rating}
        </div>
      </div>
      
      <div className="card-content">
        <div className="card-header">
          <h3>{name}</h3>
          <span className="card-price">${price}/night</span>
        </div>
        
        <p className="card-location">📍 {location}</p>
        
        <p className="card-description">{description}</p>
        
        <div className="card-footer">
          <Link to={`/destination/${id}`} className="btn btn-primary">
            View Details
          </Link>
          <button className="btn btn-secondary">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;