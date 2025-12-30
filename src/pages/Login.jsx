// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaGoogle, FaFacebookF } from 'react-icons/fa';
// import './Auth.css';

// const Login = () => {
//   const [formData, setFormData] = useState({
//     email: '',
//     password: '',
//     rememberMe: false
//   });
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setError('');
//     setLoading(true);

//     // Simple validation
//     if (!formData.email || !formData.password) {
//       setError('Please fill in all fields');
//       setLoading(false);
//       return;
//     }

//     // Simulate API call
//     setTimeout(() => {
//       // For demo purposes, accept any non-empty credentials
//       localStorage.setItem('user', JSON.stringify({
//         id: 1,
//         name: 'John Doe',
//         email: formData.email,
//         phone: '+1 (555) 123-4567',
//         bio: 'Travel enthusiast and adventure seeker',
//         preferences: ['Beach', 'Mountain', 'City']
//       }));
      
//       setLoading(false);
//       navigate('/profile');
//     }, 1500);
//   };

//   const handleDemoLogin = () => {
//     setFormData({
//       email: 'demo@example.com',
//       password: 'demo123',
//       rememberMe: false
//     });
//   };

//   const handleSocialLogin = (provider) => {
//     alert(`${provider} login would be implemented in a real app`);
//   };

//   return (
//     <div className="auth-page">
//       <div className="auth-container">
//         <div className="auth-left">
//           <div className="auth-logo">
//             <Link to="/" className="logo-link">
//               <span className="logo-icon">✈️</span>
//               <span className="logo-text">TravelEase</span>
//             </Link>
//           </div>

//           <div className="auth-content">
//             <div className="auth-header">
//               <h1>Welcome Back</h1>
//               <p>Sign in to continue your journey with us</p>
//             </div>

//             {error && (
//               <div className="auth-error">
//                 <span className="error-icon">⚠️</span>
//                 {error}
//               </div>
//             )}

//             <form onSubmit={handleSubmit} className="auth-form">
//               <div className="form-group">
//                 <label htmlFor="email">
//                   <FaEnvelope className="input-icon" />
//                   Email Address
//                 </label>
//                 <input
//                   type="email"
//                   id="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   placeholder="you@example.com"
//                   required
//                 />
//               </div>

//               <div className="form-group">
//                 <label htmlFor="password">
//                   <FaLock className="input-icon" />
//                   Password
//                 </label>
//                 <div className="password-input">
//                   <input
//                     type={showPassword ? "text" : "password"}
//                     id="password"
//                     name="password"
//                     value={formData.password}
//                     onChange={handleChange}
//                     placeholder="Enter your password"
//                     required
//                   />
//                   <button
//                     type="button"
//                     className="password-toggle"
//                     onClick={() => setShowPassword(!showPassword)}
//                   >
//                     {showPassword ? <FaEyeSlash /> : <FaEye />}
//                   </button>
//                 </div>
//               </div>

//               <div className="form-options">
//                 <label className="checkbox-container">
//                   <input
//                     type="checkbox"
//                     name="rememberMe"
//                     checked={formData.rememberMe}
//                     onChange={handleChange}
//                   />
//                   <span className="checkmark"></span>
//                   Remember me
//                 </label>
                
//                 <Link to="/forgot-password" className="forgot-link">
//                   Forgot Password?
//                 </Link>
//               </div>

//               <button 
//                 type="submit" 
//                 className="btn btn-primary auth-submit"
//                 disabled={loading}
//               >
//                 {loading ? (
//                   <>
//                     <span className="spinner"></span>
//                     Signing in...
//                   </>
//                 ) : 'Sign In'}
//               </button>

//               <div className="divider">
//                 <span>or continue with</span>
//               </div>

//               <div className="social-login">
//                 <button
//                   type="button"
//                   className="social-btn google-btn"
//                   onClick={() => handleSocialLogin('Google')}
//                 >
//                   <FaGoogle />
//                   Google
//                 </button>
//                 <button
//                   type="button"
//                   className="social-btn facebook-btn"
//                   onClick={() => handleSocialLogin('Facebook')}
//                 >
//                   <FaFacebookF />
//                   Facebook
//                 </button>
//               </div>

//               <div className="auth-footer">
//                 <p>
//                   Don't have an account?{' '}
//                   <Link to="/register" className="auth-link">
//                     Sign up here
//                   </Link>
//                 </p>
//               </div>
//             </form>

//             <div className="demo-section">
//               <p className="demo-text">Want to try it out?</p>
//               <button
//                 type="button"
//                 className="demo-btn"
//                 onClick={handleDemoLogin}
//               >
//                 Use Demo Account
//               </button>
//             </div>
//           </div>
//         </div>

//         <div className="auth-right">
//           <div className="auth-image">
//             <div className="image-overlay">
//               <h2>Discover the World</h2>
//               <p>Your perfect getaway is just a click away</p>
//               <div className="features-list">
//                 <div className="feature-item">
//                   <span className="feature-icon">🏆</span>
//                   <span>Best Price Guarantee</span>
//                 </div>
//                 <div className="feature-item">
//                   <span className="feature-icon">🛡️</span>
//                   <span>Secure Booking</span>
//                 </div>
//                 <div className="feature-item">
//                   <span className="feature-icon">🌟</span>
//                   <span>24/7 Support</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;


// At the top of Login.jsx, update the component definition:
const Login = ({ setIsAuthenticated }) => {
  // ... rest of the code
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simple validation
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    // Simulate API call
    setTimeout(() => {
      localStorage.setItem('user', JSON.stringify({
        id: 1,
        name: 'John Doe',
        email: formData.email,
        phone: '+1 (555) 123-4567',
        bio: 'Travel enthusiast and adventure seeker',
        preferences: ['Beach', 'Mountain', 'City']
      }));
      
      setIsAuthenticated(true); // Add this line
      setLoading(false);
      navigate('/profile');
    }, 1500);
  };
  
  // ... rest of the code
};