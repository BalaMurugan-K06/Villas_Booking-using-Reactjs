import React, { useState } from 'react';
import './Profile.css';

const Profile = () => {
  const [user, setUser] = useState({
    name: 'Bala Murugan K',
    email: 'balamurugan@gmail.com',
    phone: '+91 3214569875',
    bio: 'Travel enthusiast and adventure seeker',
    preferences: ['Beach', 'Mountain', 'City']
  });

  const [bookings, setBookings] = useState([
    {
      id: 1,
      destination: 'Beach Paradise Resort',
      location: 'Maldives',
      checkIn: '2024-06-15',
      checkOut: '2024-06-22',
      guests: 2,
      totalPrice: 2800,
      status: 'confirmed'
    },
    {
      id: 2,
      destination: 'Mountain View Lodge',
      location: 'Swiss Alps',
      checkIn: '2024-07-10',
      checkOut: '2024-07-17',
      guests: 4,
      totalPrice: 3200,
      status: 'upcoming'
    },
    {
      id: 3,
      destination: 'Urban Oasis Hotel',
      location: 'New York',
      checkIn: '2024-05-05',
      checkOut: '2024-05-10',
      guests: 1,
      totalPrice: 1500,
      status: 'completed'
    }
  ]);

  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState({ ...user });

  const handleEditToggle = () => {
    if (isEditing) {
      setUser(editedUser);
    } else {
      setEditedUser({ ...user });
    }
    setIsEditing(!isEditing);
  };

  const handleInputChange = (e) => {
    setEditedUser({
      ...editedUser,
      [e.target.name]: e.target.value
    });
  };

  const handleCancelBooking = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      setBookings(bookings.filter(booking => booking.id !== bookingId));
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return '#28a745';
      case 'upcoming': return '#ffc107';
      case 'completed': return '#6c757d';
      case 'cancelled': return '#dc3545';
      default: return '#6c757d';
    }
  };

  return (
    <div className="profile-page">
      <div className="container">
        <h1>My Profile</h1>
        
        <div className="profile-content">
          {/* Profile Info Card */}
          <div className="profile-card">
            <div className="profile-header">
              <div className="profile-avatar">
                {user.name.charAt(0)}
              </div>
              <div className="profile-info">
                {isEditing ? (
                  <div className="edit-form">
                    <input
                      type="text"
                      name="name"
                      value={editedUser.name}
                      onChange={handleInputChange}
                      className="edit-input"
                    />
                    <input
                      type="email"
                      name="email"
                      value={editedUser.email}
                      onChange={handleInputChange}
                      className="edit-input"
                    />
                    <input
                      type="tel"
                      name="phone"
                      value={editedUser.phone}
                      onChange={handleInputChange}
                      className="edit-input"
                    />
                    <textarea
                      name="bio"
                      value={editedUser.bio}
                      onChange={handleInputChange}
                      className="edit-textarea"
                      rows="3"
                    />
                  </div>
                ) : (
                  <>
                    <h2>{user.name}</h2>
                    <p className="profile-email">{user.email}</p>
                    <p className="profile-phone">{user.phone}</p>
                    <p className="profile-bio">{user.bio}</p>
                  </>
                )}
              </div>
            </div>
            
            <div className="profile-actions">
              <button
                onClick={handleEditToggle}
                className="btn btn-primary"
              >
                {isEditing ? 'Save Changes' : 'Edit Profile'}
              </button>
              {isEditing && (
                <button
                  onClick={() => {
                    setEditedUser({ ...user });
                    setIsEditing(false);
                  }}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>

          {/* Bookings Section */}
          <div className="bookings-section">
            <h2>My Bookings</h2>
            
            {bookings.length === 0 ? (
              <div className="no-bookings">
                <p>You have no bookings yet.</p>
              </div>
            ) : (
              <div className="bookings-list">
                {bookings.map(booking => (
                  <div key={booking.id} className="booking-card">
                    <div className="booking-header">
                      <h3>{booking.destination}</h3>
                      <span 
                        className="booking-status"
                        style={{ backgroundColor: getStatusColor(booking.status) }}
                      >
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </span>
                    </div>
                    
                    <div className="booking-details">
                      <div className="booking-info">
                        <p><strong>Location:</strong> {booking.location}</p>
                        <p><strong>Check-in:</strong> {booking.checkIn}</p>
                        <p><strong>Check-out:</strong> {booking.checkOut}</p>
                        <p><strong>Guests:</strong> {booking.guests}</p>
                      </div>
                      
                      <div className="booking-price">
                        <span className="total-price">${booking.totalPrice}</span>
                        <p>Total Price</p>
                      </div>
                    </div>
                    
                    <div className="booking-actions">
                      <button className="btn btn-primary">
                        View Details
                      </button>
                      {booking.status === 'upcoming' && (
                        <button 
                          onClick={() => handleCancelBooking(booking.id)}
                          className="btn btn-secondary"
                        >
                          Cancel Booking
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Preferences Section */}
          <div className="preferences-section">
            <h2>Travel Preferences</h2>
            <div className="preferences-list">
              {user.preferences.map((preference, index) => (
                <span key={index} className="preference-tag">
                  {preference}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;