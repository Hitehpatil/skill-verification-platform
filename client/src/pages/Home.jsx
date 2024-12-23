

// eslint-disable-next-line no-unused-vars
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
// import aboutImage from '../images/about.png'; // Import the image here

export const Home = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="container">
      <div className="hero-image">
        {/* <img
          src={aboutImage} // Use the imported image variable here
          alt="coding buddies"
        width="600"
                height="550"
        /> */}
      </div>

      <div className="content">
        <h2>We are the World Best IT Company</h2>
        <h1>
          Welcome to {user ? `${user.username}!` : ''}
        </h1>

        {user && <button onClick={handleLogout}>Logout</button>}

        <p>
          Are you ready to take your business to the next level with cutting-edge IT solutions? Look no further! At Thapa Technical, we specialize in providing innovative IT services and solutions tailored to meet your unique needs.
        </p>

        <div className="buttons">
          <button onClick={() => navigate('/register')}>Connect Now</button>
          <button onClick={() => navigate('/about')}>Learn More</button>
        </div>
      </div>

      {/* Stats Section */}
      <div className="stats">
        <div className="stat-item">
          <h3>50+</h3>
          <p>Registered Companies</p>
        </div>
        <div className="stat-item">
          <h3>100,000+</h3>
          <p>Happy Clients</p>
        </div>
        <div className="stat-item">
          <h3>500+</h3>
          <p>Well Known Developers</p>
        </div>
        <div className="stat-item">
          <h3>24/7</h3>
          <p>Service</p>
        </div>
      </div>

      {/* Extended Content Section */}
      <div className="extended-content">
        <h2 className="why-choose-Hitesh">Why Choose Thapa Technical?</h2>
        <p>
          With years of experience in the industry, Thapa Technical has built a reputation for delivering high-quality IT solutions that drive success. Our team of experts works tirelessly to bring you the best technology, strategies, and customer support, making us a trusted partner in the tech world.
        </p>

        <div className="services">
          <div className="service-item">
            <h3>Custom Software Development</h3>
            <p>We provide tailor-made software solutions that align with your business goals and streamline operations.</p>
          </div>
          <div className="service-item">
            <h3>Cloud Solutions</h3>
            <p>Our cloud solutions ensure that your business is agile, scalable, and always accessible.</p>
          </div>
          <div className="service-item">
            <h3>Cybersecurity</h3>
            <p>Protect your business with our state-of-the-art cybersecurity solutions, keeping your data safe from threats.</p>
          </div>
        </div>

        <h2 className="what-our-client-say">What Our Clients Say</h2>
        <p className="p1">
          “Thapa Technical transformed our business with their innovative solutions. Their team’s expertise and dedication are unmatched.”
        </p>
        <p className="p2">
          “Our experience with Thapa Technical has been phenomenal! They truly care about their clients and go the extra mile.”
        </p>
      </div>
    </div>
  );
};

export default Home;
