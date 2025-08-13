import React, { useState, useEffect } from 'react';
import { FiMapPin, FiPhone, FiClock, FiMail } from 'react-icons/fi';

const Brands = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Base styles
  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '30px'
  };

  // Responsive grid style
  const locationGridStyle = {
    display: 'grid',
    gap: '20px',
    gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)'
  };

  const brandGridStyle = {
    display: 'grid',
    gap: '20px',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))'
  };

  const cardHoverStyle = {
    transition: 'transform 0.2s',
    ':hover': {
      transform: 'translateY(-5px)'
    }
  };

  // Your existing data arrays...
  const brands = [ /* ... */ ];
  const locations = [ /* ... */ ];

  return (
    <div style={containerStyle}>
      {/* Shop Locations Section */}
      <section>
        <h1 style={{
          textAlign: 'center',
          color: '#2a6496',
          marginBottom: '30px',
          fontSize: 'clamp(1.5rem, 4vw, 2rem)'
        }}>
          Our Locations in Yaoundé
        </h1>
        
        <div style={locationGridStyle}>
          {locations.map((location, index) => (
            <div key={index} style={{
              backgroundColor: location.isMain ? '#f0f7ff' : '#f9f9f9',
              borderRadius: '10px',
              padding: '25px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              border: location.isMain ? '2px solid #2a6496' : '1px solid #eee'
            }}>
              {/* Location content... */}
            </div>
          ))}
        </div>
      </section>
      
      {/* Brands Section */}
      <section>
        <h2 style={{
          textAlign: 'center',
          color: '#2a6496',
          marginBottom: '20px',
          fontSize: 'clamp(1.3rem, 3vw, 1.7rem)'
        }}>
          Featured Brands
        </h2>
        
        <div style={brandGridStyle}>
          {brands.map((brand, index) => (
            <div key={index} style={{
              backgroundColor: '#f9f9f9',
              borderRadius: '10px',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              ...cardHoverStyle
            }}>
              {/* Brand content... */}
            </div>
          ))}
        </div>
      </section>
      
      {/* Map Section */}
      <section>
        <h2 style={{
          textAlign: 'center',
          color: '#2a6496',
          marginBottom: '20px',
          fontSize: 'clamp(1.3rem, 3vw, 1.7rem)'
        }}>
          Find Us on Map
        </h2>
        
        <div style={{
          height: '400px',
          backgroundColor: '#eee',
          borderRadius: '10px',
          overflow: 'hidden',
          position: 'relative'
        }}>
          {/* Map iframe... */}
        </div>
      </section>
    </div>
  );
};

export default Brands;