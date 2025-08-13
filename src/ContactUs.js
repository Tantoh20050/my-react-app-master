import React, { useState } from 'react';
import { FiMapPin, FiPhone, FiMail, FiClock, FiSend } from 'react-icons/fi';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [isMobile] = useState(window.innerWidth < 768);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add your form submission logic here
  };

  // Inline styles
  const styles = {
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '20px',
      display: 'flex',
      flexDirection: isMobile ? 'column' : 'row',
      gap: '40px',
      fontFamily: 'Arial, sans-serif'
    },
    contactInfo: {
      flex: 1,
      backgroundColor: '#f8f9fa',
      padding: '30px',
      borderRadius: '8px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    },
    formContainer: {
      flex: 1,
      backgroundColor: '#ffffff',
      padding: '30px',
      borderRadius: '8px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    },
    sectionTitle: {
      color: '#2a6496',
      fontSize: '28px',
      marginBottom: '20px',
      borderBottom: '2px solid #2a6496',
      paddingBottom: '10px'
    },
    contactItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      marginBottom: '20px',
      color: '#333'
    },
    icon: {
      fontSize: '24px',
      color: '#2a6496'
    },
    formGroup: {
      marginBottom: '20px'
    },
    label: {
      display: 'block',
      marginBottom: '8px',
      fontWeight: '600',
      color: '#333'
    },
    input: {
      width: '100%',
      padding: '12px',
      borderRadius: '4px',
      border: '1px solid #ddd',
      fontSize: '16px',
      boxSizing: 'border-box'
    },
    textarea: {
      width: '100%',
      padding: '12px',
      borderRadius: '4px',
      border: '1px solid #ddd',
      fontSize: '16px',
      minHeight: '150px',
      resize: 'vertical',
      boxSizing: 'border-box'
    },
    submitBtn: {
      backgroundColor: '#2a6496',
      color: 'white',
      border: 'none',
      padding: '12px 25px',
      borderRadius: '4px',
      fontSize: '16px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      transition: 'background-color 0.3s',
      ':hover': {
        backgroundColor: '#1d4b7a'
      }
    },
    mapContainer: {
      marginTop: '40px',
      height: '400px',
      borderRadius: '8px',
      overflow: 'hidden',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    }
  };

  return (
    <div style={{ backgroundColor: '#f0f2f5', padding: '40px 0' }}>
      <div style={styles.container}>
        {/* Contact Information */}
        <div style={styles.contactInfo}>
          <h2 style={styles.sectionTitle}>Contact Information</h2>
          
          <div style={styles.contactItem}>
            <FiMapPin style={styles.icon} />
            <div>
              <h3 style={{ margin: '0 0 5px 0' }}>Our Address</h3>
              <p style={{ margin: 0 }}>123 Tech Street, Silicon Valley, CA 94000</p>
            </div>
          </div>
          
          <div style={styles.contactItem}>
            <FiPhone style={styles.icon} />
            <div>
              <h3 style={{ margin: '0 0 5px 0' }}>Phone Number</h3>
              <p style={{ margin: 0 }}>+1 (555) 123-4567</p>
              <p style={{ margin: '5px 0 0 0' }}>Mon-Fri: 9am-6pm</p>
            </div>
          </div>
          
          <div style={styles.contactItem}>
            <FiMail style={styles.icon} />
            <div>
              <h3 style={{ margin: '0 0 5px 0' }}>Email Address</h3>
              <p style={{ margin: 0 }}>contact@techcompany.com</p>
              <p style={{ margin: '5px 0 0 0' }}>Support: support@techcompany.com</p>
            </div>
          </div>
          
          <div style={styles.contactItem}>
            <FiClock style={styles.icon} />
            <div>
              <h3 style={{ margin: '0 0 5px 0' }}>Working Hours</h3>
              <p style={{ margin: 0 }}>Monday - Friday: 9:00 - 18:00</p>
              <p style={{ margin: '5px 0 0 0' }}>Saturday: 10:00 - 15:00</p>
              <p style={{ margin: '5px 0 0 0' }}>Sunday: Closed</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div style={styles.formContainer}>
          <h2 style={styles.sectionTitle}>Send Us a Message</h2>
          <form onSubmit={handleSubmit}>
            <div style={styles.formGroup}>
              <label style={styles.label} htmlFor="name">Your Name</label>
              <input
                style={styles.input}
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            
            <div style={styles.formGroup}>
              <label style={styles.label} htmlFor="email">Email Address</label>
              <input
                style={styles.input}
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            
            <div style={styles.formGroup}>
              <label style={styles.label} htmlFor="message">Your Message</label>
              <textarea
                style={styles.textarea}
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>
            
            <button 
              type="submit" 
              style={styles.submitBtn}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#1d4b7a'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#2a6496'}
            >
              <FiSend /> Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Map Section */}
      <div style={{ maxWidth: '1200px', margin: '40px auto 0', padding: '0 20px' }}>
        <h2 style={{ ...styles.sectionTitle, textAlign: 'center' }}>Find Us on Map</h2>
        <div style={styles.mapContainer}>
          <iframe
            title="Company Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.665325595728!2d-122.0842495846822!3d37.422065979825!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fba02909f865d%3A0xdf6f003b7558a42!2sGolden%20Gate%20Bridge!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;