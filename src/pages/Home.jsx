// import React from 'react';
// import SearchBar from '../components/SearchBar';
// import DestinationCard from '../components/DestinationCard';
// import { destinations } from '../data/destinations';
// import './Home.css';

// const Home = () => {
//   const featuredDestinations = destinations.slice(0, 6);

//   return (
//     <div className="home">
//       {/* Hero Section */}
//       <section className="hero-section">
//         <div className="container">
//           <div className="hero-content">
//             <h1>Discover Amazing Places Around The World</h1>
//             <p>Book your perfect getaway with our exclusive deals and offers</p>
//           </div>
//         </div>
//       </section>

//       {/* Search Section */}
//       <section className="search-section">
//         <div className="container">
//           <SearchBar />
//         </div>
//       </section>

//       {/* Featured Destinations */}
//       <section className="featured-section">
//         <div className="container">
//           <div className="section-header">
//             <h2>Featured Destinations</h2>
//             <p>Discover our most popular destinations</p>
//           </div>
          
//           <div className="destinations-grid">
//             {featuredDestinations.map(destination => (
//               <DestinationCard 
//                 key={destination.id} 
//                 destination={destination} 
//               />
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="features-section">
//         <div className="container">
//           <div className="section-header">
//             <h2>Why Choose Us</h2>
//             <p>We provide the best travel experience</p>
//           </div>
          
//           <div className="features-grid">
//             <div className="feature-card">
//               <div className="feature-icon">🏆</div>
//               <h3>Best Price Guarantee</h3>
//               <p>We guarantee the best prices for all our destinations</p>
//             </div>
            
//             <div className="feature-card">
//               <div className="feature-icon">🛡️</div>
//               <h3>Secure Booking</h3>
//               <p>Your information and transactions are completely secure</p>
//             </div>
            
//             <div className="feature-card">
//               <div className="feature-icon">🌟</div>
//               <h3>24/7 Support</h3>
//               <p>Round-the-clock customer support for all your needs</p>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Home;


import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import DestinationCard from '../components/DestinationCard';
import { destinations } from '../data/destinations';
import './Home.css';

const Home = () => {
  const [featuredDestinations, setFeaturedDestinations] = useState([]);
  const [popularDestinations, setPopularDestinations] = useState([]);

  useEffect(() => {
    // Featured destinations (first 6)
    setFeaturedDestinations(destinations.slice(0, 6));
    
    // Popular destinations (based on rating and review count)
    const popular = [...destinations]
      .sort((a, b) => {
        // Sort by rating first, then by review count
        if (b.rating !== a.rating) {
          return b.rating - a.rating;
        }
        return b.reviewCount - a.reviewCount;
      })
      .slice(0, 6);
    
    setPopularDestinations(popular);
  }, []);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1>Discover Amazing Places Around The World</h1>
            <p>Book your perfect getaway with our exclusive deals and offers</p>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="search-section">
        <div className="container">
          <SearchBar />
        </div>
      </section>

      {/* Popular Destinations Section */}
      <section className="popular-section">
        <div className="container">
          <div className="section-header">
            <h2>Discover our most popular destinations</h2>
            <p>These are the destinations our guests love the most</p>
          </div>
          
          <div className="destinations-grid">
            {popularDestinations.map(destination => (
              <DestinationCard 
                key={destination.id} 
                destination={destination} 
              />
            ))}
          </div>


          
        </div>
      </section>

      
          
          
        

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose Us</h2>
            <p>We provide the best travel experience</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h3>Best Price Guarantee</h3>
              <p>We guarantee the best prices for all our destinations</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3>Secure Booking</h3>
              <p>Your information and transactions are completely secure</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🌟</div>
              <h3>24/7 Support</h3>
              <p>Round-the-clock customer support for all your needs</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">✈️</div>
              <h3>Easy Cancellation</h3>
              <p>Flexible cancellation policies for peace of mind</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2>What Our Guests Say</h2>
            <p>Read reviews from travelers who booked with us</p>
          </div>
          
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"The booking process was seamless and the resort exceeded all expectations. Highly recommended!"</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">SJ</div>
                <div className="author-info">
                  <h4>Sarah Johnson</h4>
                  <span>Traveler from USA</span>
                </div>
              </div>
            </div>
            
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"Amazing service and great value for money. Will definitely use this platform again for my next trip!"</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">MC</div>
                <div className="author-info">
                  <h4>Michael Chen</h4>
                  <span>Traveler from Canada</span>
                </div>
              </div>
            </div>
            
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"The customer support team was incredibly helpful when I needed to make changes to my booking."</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">EW</div>
                <div className="author-info">
                  <h4>Emma Wilson</h4>
                  <span>Traveler from UK</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <h2>Stay Updated with Travel Deals</h2>
            <p>Subscribe to our newsletter for exclusive offers and travel tips</p>
            <form className="newsletter-form">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="newsletter-input"
              />
              <button type="submit" className="btn btn-primary">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;