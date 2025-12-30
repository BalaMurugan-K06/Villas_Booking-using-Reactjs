// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { FaUser, FaEnvelope, FaPhone, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
// import './Auth.css';

// const Register = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     password: '',
//     confirmPassword: '',
//     agreeToTerms: false,
//     subscribe: true
//   });
//   const [showPassword, setShowPassword] = useState({
//     password: false,
//     confirmPassword: false
//   });
//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value
//     }));
    
//     // Clear error when user starts typing
//     if (errors[name]) {
//       setErrors(prev => ({ ...prev, [name]: '' }));
//     }
//   };

//   const validateForm = () => {
//     const newErrors = {};
    
//     if (!formData.name.trim()) {
//       newErrors.name = 'Name is required';
//     }
    
//     if (!formData.email.trim()) {
//       newErrors.email = 'Email is required';
//     } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
//       newErrors.email = 'Email is invalid';
//     }
    
//     if (!formData.password) {
//       newErrors.password = 'Password is required';
//     } else if (formData.password.length < 6) {
//       newErrors.password = 'Password must be at least 6 characters';
//     }
    
//     if (!formData.confirmPassword) {
//       newErrors.confirmPassword = 'Please confirm your password';
//     } else if (formData.password !== formData.confirmPassword) {
//       newErrors.confirmPassword = 'Passwords do not match';
//     }
    
//     if (!formData.agreeToTerms) {
//       newErrors.agreeToTerms = 'You must agree to the terms';
//     }
    
//     return newErrors;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const validationErrors = validateForm();
    
//     if (Object.keys(validationErrors).length > 0) {
//       setErrors(validationErrors);
//       return;
//     }
    
//     setLoading(true);

//     // Simulate API call
//     setTimeout(() => {
//       localStorage.setItem('user', JSON.stringify({
//         id: Date.now(),
//         name: formData.name,
//         email: formData.email,
//         phone: formData.phone,
//         bio: 'New travel enthusiast',
//         preferences: []
//       }));
      
//       setLoading(false);
//       navigate('/profile');
//     }, 1500);
//   };

//   const togglePasswordVisibility = (field) => {
//     setShowPassword(prev => ({
//       ...prev,
//       [field]: !prev[field]
//     }));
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
//               <h1>Create Account</h1>
//               <p>Join thousands of travelers exploring the world</p>
//             </div>

//             <form onSubmit={handleSubmit} className="auth-form">
//               <div className="form-row">
//                 <div className="form-group">
//                   <label htmlFor="name">
//                     <FaUser className="input-icon" />
//                     Full Name
//                   </label>
//                   <input
//                     type="text"
//                     id="name"
//                     name="name"
//                     value={formData.name}
//                     onChange={handleChange}
//                     placeholder="John Doe"
//                     className={errors.name ? 'error' : ''}
//                   />
//                   {errors.name && <span className="error-message">{errors.name}</span>}
//                 </div>
//               </div>

//               <div className="form-row">
//                 <div className="form-group">
//                   <label htmlFor="email">
//                     <FaEnvelope className="input-icon" />
//                     Email Address
//                   </label>
//                   <input
//                     type="email"
//                     id="email"
//                     name="email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     placeholder="you@example.com"
//                     className={errors.email ? 'error' : ''}
//                   />
//                   {errors.email && <span className="error-message">{errors.email}</span>}
//                 </div>
//               </div>

//               <div className="form-row">
//                 <div className="form-group">
//                   <label htmlFor="phone">
//                     <FaPhone className="input-icon" />
//                     Phone Number (Optional)
//                   </label>
//                   <input
//                     type="tel"
//                     id="phone"
//                     name="phone"
//                     value={formData.phone}
//                     onChange={handleChange}
//                     placeholder="+1 (555) 123-4567"
//                   />
//                 </div>
//               </div>

//               <div className="form-row">
//                 <div className="form-group">
//                   <label htmlFor="password">
//                     <FaLock className="input-icon" />
//                     Password
//                   </label>
//                   <div className="password-input">
//                     <input
//                       type={showPassword.password ? "text" : "password"}
//                       id="password"
//                       name="password"
//                       value={formData.password}
//                       onChange={handleChange}
//                       placeholder="At least 6 characters"
//                       className={errors.password ? 'error' : ''}
//                     />
//                     <button
//                       type="button"
//                       className="password-toggle"
//                       onClick={() => togglePasswordVisibility('password')}
//                     >
//                       {showPassword.password ? <FaEyeSlash /> : <FaEye />}
//                     </button>
//                   </div>
//                   {errors.password && <span className="error-message">{errors.password}</span>}
//                 </div>

//                 <div className="form-group">
//                   <label htmlFor="confirmPassword">
//                     <FaLock className="input-icon" />
//                     Confirm Password
//                   </label>
//                   <div className="password-input">
//                     <input
//                       type={showPassword.confirmPassword ? "text" : "password"}
//                       id="confirmPassword"
//                       name="confirmPassword"
//                       value={formData.confirmPassword}
//                       onChange={handleChange}
//                       placeholder="Confirm your password"
//                       className={errors.confirmPassword ? 'error' : ''}
//                     />
//                     <button
//                       type="button"
//                       className="password-toggle"
//                       onClick={() => togglePasswordVisibility('confirmPassword')}
//                     >
//                       {showPassword.confirmPassword ? <FaEyeSlash /> : <FaEye />}
//                     </button>
//                   </div>
//                   {errors.confirmPassword && (
//                     <span className="error-message">{errors.confirmPassword}</span>
//                   )}
//                 </div>
//               </div>

//               <div className="form-options">
//                 <label className="checkbox-container">
//                   <input
//                     type="checkbox"
//                     name="agreeToTerms"
//                     checked={formData.agreeToTerms}
//                     onChange={handleChange}
//                   />
//                   <span className="checkmark"></span>
//                   I agree to the{' '}
//                   <Link to="/terms" className="inline-link">Terms & Conditions</Link>
//                   {' '}and{' '}
//                   <Link to="/privacy" className="inline-link">Privacy Policy</Link>
//                 </label>
//                 {errors.agreeToTerms && (
//                   <span className="error-message terms-error">{errors.agreeToTerms}</span>
//                 )}

//                 <label className="checkbox-container">
//                   <input
//                     type="checkbox"
//                     name="subscribe"
//                     checked={formData.subscribe}
//                     onChange={handleChange}
//                   />
//                   <span className="checkmark"></span>
//                   Subscribe to our newsletter for travel deals and tips
//                 </label>
//               </div>

//               <button 
//                 type="submit" 
//                 className="btn btn-primary auth-submit"
//                 disabled={loading}
//               >
//                 {loading ? (
//                   <>
//                     <span className="spinner"></span>
//                     Creating Account...
//                   </>
//                 ) : 'Create Account'}
//               </button>

//               <div className="auth-footer">
//                 <p>
//                   Already have an account?{' '}
//                   <Link to="/login" className="auth-link">
//                     Sign in here
//                   </Link>
//                 </p>
//               </div>
//             </form>
//           </div>
//         </div>

//         <div className="auth-right register-right">
//           <div className="auth-image">
//             <div className="image-overlay">
//               <h2>Start Your Adventure</h2>
//               <p>Join our community of travelers and explore amazing destinations</p>
              
//               <div className="benefits-container">
//                 <h3>Why join us?</h3>
//                 <div className="benefits-grid">
//                   <div className="benefit-card">
//                     <div className="benefit-icon">🎯</div>
//                     <h4>Personalized Recommendations</h4>
//                     <p>Get tailored travel suggestions based on your preferences</p>
//                   </div>
//                   <div className="benefit-card">
//                     <div className="benefit-icon">💰</div>
//                     <h4>Exclusive Deals</h4>
//                     <p>Access member-only discounts and special offers</p>
//                   </div>
//                   <div className="benefit-card">
//                     <div className="benefit-icon">📱</div>
//                     <h4>Easy Management</h4>
//                     <p>Manage all your bookings in one place</p>
//                   </div>
//                   <div className="benefit-card">
//                     <div className="benefit-icon">🏆</div>
//                     <h4>Rewards Program</h4>
//                     <p>Earn points on every booking for future discounts</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Register;


// At the top of Register.jsx, update the component definition:
const Register = ({ setIsAuthenticated }) => {
  // ... rest of the code
  
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      localStorage.setItem('user', JSON.stringify({
        id: Date.now(),
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        bio: 'New travel enthusiast',
        preferences: []
      }));
      
      setIsAuthenticated(true); // Add this line
      setLoading(false);
      navigate('/profile');
    }, 1500);
  };
  
  // ... rest of the code
};