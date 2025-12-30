import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import BookingForm from '../components/BookingForm';
import { destinations } from '../data/destinations';
import './Details.css';

const Details = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [destination, setDestination] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const foundDestination = destinations.find(dest => dest.id === parseInt(id));
    if (foundDestination) {
      setDestination(foundDestination);
    } else {
      navigate('/');
    }
  }, [id, navigate]);

  if (!destination) {
    return <div className="loading">Loading...</div>;
  }

  const handleBookingSubmit = (bookingDetails) => {
    console.log('Booking submitted:', bookingDetails);
    // In a real app, you would send this data to your backend
  };

  return (
    <div className="details-page">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <button onClick={() => navigate(-1)} className="back-btn">
            ← Back to Results
          </button>
        </div>

        {/* Destination Header */}
        <div className="destination-header">
          <h1>{destination.name}</h1>
          <div className="destination-meta">
            <span className="location">📍 {destination.location}</span>
            <span className="rating">⭐ {destination.rating} ({destination.reviewCount} reviews)</span>
          </div>
        </div>

        <div className="details-content">
          {/* Main Content */}
          <div className="main-content">
            {/* Image Gallery */}
            <div className="image-gallery">
              <div className="main-image">
                <img src={destination.images[activeImage]} alt={destination.name} />
              </div>
              <div className="thumbnail-grid">
                {destination.images.map((image, index) => (
                  <div
                    key={index}
                    className={`thumbnail ${activeImage === index ? 'active' : ''}`}
                    onClick={() => setActiveImage(index)}
                  >
                    <img src={image} alt={`${destination.name} view ${index + 1}`} />
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="description-section">
              <h2>About this place</h2>
              <p>{destination.description}</p>
            </div>

            {/* Amenities */}
            <div className="amenities-section">
              <h2>Amenities</h2>
              <div className="amenities-grid">
                {destination.amenities.map((amenity, index) => (
                  <div key={index} className="amenity-item">
                    <span className="amenity-icon">✓</span>
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="reviews-section">
              <h2>Reviews</h2>
              <div className="reviews-list">
                {destination.reviews.slice(0, 3).map((review, index) => (
                  <div key={index} className="review-card">
                    <div className="review-header">
                      <div className="reviewer-info">
                        <div className="reviewer-avatar">
                          {review.name.charAt(0)}
                        </div>
                        <div>
                          <h4>{review.name}</h4>
                          <span className="review-date">{review.date}</span>
                        </div>
                      </div>
                      <div className="review-rating">⭐ {review.rating}</div>
                    </div>
                    <p className="review-content">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="booking-sidebar">
            <div className="price-card">
              <div className="price-header">
                <span className="price">${destination.price}</span>
                <span className="price-unit">per night</span>
              </div>
              <BookingForm 
                destination={destination} 
                onBookingSubmit={handleBookingSubmit}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;