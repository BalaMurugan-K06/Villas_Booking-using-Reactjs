import React, { useState } from 'react';
import './BookingForm.css';

const BookingForm = ({ destination, onBookingSubmit }) => {
  const [bookingData, setBookingData] = useState({
    fullName: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guests: 1,
    specialRequests: ''
  });

  const handleChange = (e) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const bookingDetails = {
      ...bookingData,
      destinationName: destination.name,
      totalPrice: destination.price * bookingData.guests
    };
    onBookingSubmit(bookingDetails);
    alert('Booking submitted successfully!');
  };

  return (
    <div className="booking-form">
      <h2>Book Your Stay</h2>
      <div className="price-summary">
        <div className="price-item">
          <span>${destination.price} x {bookingData.guests} nights</span>
          <span>${destination.price * bookingData.guests}</span>
        </div>
        <div className="price-total">
          <span>Total</span>
          <span>${destination.price * bookingData.guests}</span>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="fullName">Full Name</label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={bookingData.fullName}
            onChange={handleChange}
            required
            placeholder="Enter your full name"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={bookingData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={bookingData.phone}
              onChange={handleChange}
              required
              placeholder="Enter your phone number"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="checkIn">Check-in Date</label>
            <input
              type="date"
              id="checkIn"
              name="checkIn"
              value={bookingData.checkIn}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="checkOut">Check-out Date</label>
            <input
              type="date"
              id="checkOut"
              name="checkOut"
              value={bookingData.checkOut}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="guests">Number of Guests</label>
          <select
            id="guests"
            name="guests"
            value={bookingData.guests}
            onChange={handleChange}
          >
            {[1, 2, 3, 4, 5, 6].map(num => (
              <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="specialRequests">Special Requests</label>
          <textarea
            id="specialRequests"
            name="specialRequests"
            value={bookingData.specialRequests}
            onChange={handleChange}
            placeholder="Any special requests or requirements..."
            rows="4"
          />
        </div>

        <button type="submit" className="btn btn-primary book-btn">
          Confirm Booking
        </button>
      </form>
    </div>
  );
};

export default BookingForm;