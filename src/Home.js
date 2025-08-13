import React, { useState, useEffect } from 'react';
import { FiShoppingCart, FiStar, FiCpu, FiMonitor, FiHardDrive, FiHeadphones, FiTruck, FiShield, FiClock, FiTag, FiX } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  // Format numbers as XAF currency (Cameroon)
  const formatXAF = (amount) => {
    return new Intl.NumberFormat('en-CM', {
      style: 'currency',
      currency: 'XAF',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cartItems, setCartItems] = useState([]);
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [showLearnMore, setShowLearnMore] = useState(false);
  const [claimedOffers, setClaimedOffers] = useState([]);
  const navigate = useNavigate();

  // Sample products with realistic Cameroon prices
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      setProducts([
        {
          id: 1,
          name: 'HP EliteBook 840',
          price: 450000, // ~$750
          category: 'Laptops',
          rating: 4,
          image: 'https://example.com/laptop.jpg'
        },
        {
          id: 2,
          name: 'Logitech MX Master 3',
          price: 35000, // ~$58
          category: 'Accessories',
          rating: 5,
          image: 'https://example.com/mouse.jpg'
        }
      ]);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
    alert(`${product.name} added to cart!`);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      console.log('Subscribed with email:', email);
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const claimOffer = (code) => {
    setClaimedOffers([...claimedOffers, code]);
    alert(`Offer ${code} claimed! Use this code at checkout.`);
  };

  const featuredCategories = [
    { id: 1, name: 'Laptops', icon: <FiCpu size={32} /> },
    { id: 2, name: 'Monitors', icon: <FiMonitor size={32} /> },
    { id: 3, name: 'Storage', icon: <FiHardDrive size={32} /> },
    { id: 4, name: 'Audio', icon: <FiHeadphones size={32} /> },
  ];

  const trustIndicators = [
    { icon: <FiTruck size={24} />, title: "Free Shipping", description: `On orders over ${formatXAF(25000)}` },
    { icon: <FiShield size={24} />, title: "2-Year Warranty", description: "On all products" },
    { icon: <FiClock size={24} />, title: "24/7 Support", description: "Dedicated technical support" },
    { icon: <FiTag size={24} />, title: "Best Price", description: "Guaranteed unbeatable prices" }
  ];

  const testimonials = [
    { 
      name: "John M.", 
      role: "Entrepreneur, Douala", 
      quote: "The after-sales service is exceptional. They quickly resolved an issue with my laptop.", 
      rating: 5 
    },
    { 
      name: "Amina O.", 
      role: "Student, Yaoundé", 
      quote: "Found quality products at affordable prices. Fast delivery across the city.", 
      rating: 5 
    },
    { 
      name: "Samuel T.", 
      role: "Graphic Designer, Bafoussam", 
      quote: "My new monitor transformed my work. Perfect colors for design.", 
      rating: 4 
    }
  ];

  const specialOffers = [
    { 
      id: 1, 
      title: "Weekend Flash Sale", 
      discount: "30% OFF", 
      description: "On selected gaming accessories", 
      code: "WEEKEND30" 
    },
    { 
      id: 2, 
      title: "New Customer Deal", 
      discount: formatXAF(10000) + " OFF", 
      description: `On your first order over ${formatXAF(50000)}`, 
      code: "WELCOME10" 
    }
  ];

  return (
    <div style={{ fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", color: '#333' }}>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        color: 'white',
        padding: '0 20px'
      }}>
        <div>
          <h1 style={{ fontSize: '3rem', marginBottom: '20px' }}>Premium Computer Hardware in Cameroon</h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '30px', maxWidth: '700px', margin: '0 auto 30px' }}>
            Get quality tech at the best prices with delivery across Cameroon
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
            <button 
              onClick={() => navigate('/services')}
              style={{
                padding: '12px 30px',
                backgroundColor: '#0066ff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                fontSize: '1rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#0052cc'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#0066ff'}
            >
              Shop Now
            </button>
            <button 
              onClick={() => setShowLearnMore(true)}
              style={{
                padding: '12px 30px',
                backgroundColor: 'transparent',
                color: 'white',
                border: '2px solid white',
                borderRadius: '4px',
                fontSize: '1rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.target.backgroundColor = 'rgba(255,255,255,0.1)';
                e.target.color = '#fff';
              }}
              onMouseOut={(e) => {
                e.target.backgroundColor = 'transparent';
                e.target.color = 'white';
              }}
            >
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Learn More Modal */}
      {showLearnMore && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '8px',
            maxWidth: '600px',
            width: '90%',
            position: 'relative'
          }}>
            <button 
              onClick={() => setShowLearnMore(false)}
              style={{
                position: 'absolute',
                top: '15px',
                right: '15px',
                background: 'none',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer'
              }}
            >
              <FiX />
            </button>
            <h2 style={{ marginBottom: '20px', color: '#0066ff' }}>About Our Store</h2>
            <p style={{ marginBottom: '15px' }}>
              We're Cameroon's leading provider of quality computer hardware and accessories at competitive prices.
            </p>
            <p style={{ marginBottom: '15px' }}>
              Serving customers nationwide since 2015 with reliable tech solutions and excellent support.
            </p>
            <h3 style={{ margin: '20px 0 10px', color: '#0066ff' }}>Our Promise</h3>
            <ul style={{ marginBottom: '20px', paddingLeft: '20px' }}>
              <li style={{ marginBottom: '8px' }}>100% genuine products</li>
              <li style={{ marginBottom: '8px' }}>30-day money back guarantee</li>
              <li style={{ marginBottom: '8px' }}>Nationwide delivery</li>
              <li style={{ marginBottom: '8px' }}>Secure payment options</li>
            </ul>
            <button 
              onClick={() => {
                setShowLearnMore(false);
                navigate('/services');
              }}
              style={{
                padding: '10px 20px',
                backgroundColor: '#0066ff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              View Products
            </button>
          </div>
        </div>
      )}

      {/* Trust Indicators */}
      <section style={{ padding: '60px 20px', backgroundColor: '#f9f9f9' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '40px', fontSize: '2rem' }}>Why Shop With Us?</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '30px'
          }}>
            {trustIndicators.map((item, index) => (
              <div key={index} style={{
                backgroundColor: 'white',
                padding: '30px 20px',
                borderRadius: '8px',
                textAlign: 'center',
                boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
                transition: 'transform 0.3s ease'
              }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ color: '#0066ff', marginBottom: '15px' }}>{item.icon}</div>
                <h3 style={{ marginBottom: '10px' }}>{item.title}</h3>
                <p style={{ color: '#666' }}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section style={{ padding: '60px 20px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '40px', fontSize: '2rem' }}>Shop by Category</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '25px'
          }}>
            {featuredCategories.map((category) => (
              <div key={category.id} style={{
                backgroundColor: '#fff',
                border: '1px solid #eee',
                borderRadius: '8px',
                padding: '30px 20px',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
                onClick={() => navigate(`/category/${category.id}`)}
                onMouseOver={(e) => {
                  e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
                  e.currentTarget.style.transform = 'translateY(-5px)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ color: '#0066ff', marginBottom: '15px' }}>{category.icon}</div>
                <h3 style={{ marginBottom: '15px' }}>{category.name}</h3>
                <button style={{
                  padding: '8px 20px',
                  backgroundColor: '#f0f0f0',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                  onMouseOver={(e) => e.target.style.backgroundColor = '#0066ff'}
                  onMouseOut={(e) => e.target.style.backgroundColor = '#f0f0f0'}
                >
                  Browse
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers */}
      <section style={{ padding: '60px 20px', backgroundColor: '#0066ff', color: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '40px', fontSize: '2rem' }}>Limited Time Offers</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '30px'
          }}>
            {specialOffers.map((offer) => (
              <div key={offer.id} style={{
                backgroundColor: 'rgba(255,255,255,0.1)',
                padding: '30px',
                borderRadius: '8px',
                position: 'relative',
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.2)'
              }}>
                {claimedOffers.includes(offer.code) ? (
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.7)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'column'
                  }}>
                    <div style={{ fontSize: '1.5rem', marginBottom: '10px' }}>✓ Offer Claimed</div>
                    <div style={{ fontFamily: 'monospace' }}>{offer.code}</div>
                  </div>
                ) : (
                  <>
                    <div style={{
                      position: 'absolute',
                      top: '10px',
                      right: '10px',
                      backgroundColor: '#ff4757',
                      color: 'white',
                      padding: '5px 10px',
                      borderRadius: '4px',
                      fontSize: '0.8rem',
                      fontWeight: 'bold'
                    }}>
                      HOT DEAL
                    </div>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>{offer.title}</h3>
                    <div style={{
                      fontSize: '2rem',
                      fontWeight: 'bold',
                      margin: '20px 0',
                      color: '#ffdd59'
                    }}>{offer.discount}</div>
                    <p style={{ marginBottom: '20px' }}>{offer.description}</p>
                    <div style={{
                      backgroundColor: 'rgba(255,255,255,0.2)',
                      padding: '8px',
                      borderRadius: '4px',
                      display: 'inline-block',
                      marginBottom: '20px',
                      fontFamily: 'monospace'
                    }}>
                      Code: {offer.code}
                    </div>
                    <br />
                    <button 
                      onClick={() => claimOffer(offer.code)}
                      style={{
                        padding: '12px 30px',
                        backgroundColor: 'white',
                        color: '#0066ff',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '1rem',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => {
                        e.target.style.backgroundColor = '#f0f0f0';
                        e.target.style.transform = 'scale(1.05)';
                      }}
                      onMouseOut={(e) => {
                        e.target.style.backgroundColor = 'white';
                        e.target.style.transform = 'scale(1)';
                      }}
                    >
                      Claim Offer
                    </button>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '60px 20px', backgroundColor: '#f9f9f9' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '40px', fontSize: '2rem' }}>What Our Customers Say</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '30px'
          }}>
            {testimonials.map((testimonial, index) => (
              <div key={index} style={{
                backgroundColor: 'white',
                padding: '30px',
                borderRadius: '8px',
                boxShadow: '0 5px 15px rgba(0,0,0,0.05)'
              }}>
                <div style={{ display: 'flex', marginBottom: '15px' }}>
                  {[...Array(5)].map((_, i) => (
                    <FiStar 
                      key={i} 
                      style={{ 
                        fill: i < testimonial.rating ? "#FFD700" : "none", 
                        color: i < testimonial.rating ? "#FFD700" : "#ddd",
                        marginRight: '3px'
                      }} 
                    />
                  ))}
                </div>
                <p style={{ fontStyle: 'italic', marginBottom: '20px', fontSize: '1.1rem' }}>
                  "{testimonial.quote}"
                </p>
                <div>
                  <strong style={{ display: 'block' }}>{testimonial.name}</strong>
                  <span style={{ color: '#666' }}>{testimonial.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Comparison */}
      <section style={{ padding: '60px 20px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '40px', fontSize: '2rem' }}>Upgrade Your Tech Experience</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '40px',
            marginBottom: '40px'
          }}>
            <div style={{
              backgroundColor: '#ffecec',
              padding: '30px',
              borderRadius: '8px',
              borderLeft: '5px solid #ff6b6b'
            }}>
              <h3 style={{ color: '#ff6b6b', marginBottom: '20px' }}>Before Upgrade</h3>
              <ul style={{ listStyleType: 'none', padding: 0 }}>
                <li style={{ marginBottom: '10px', paddingLeft: '25px', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0, color: '#ff6b6b' }}>✗</span> Slow performance
                </li>
                <li style={{ marginBottom: '10px', paddingLeft: '25px', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0, color: '#ff6b6b' }}>✗</span> Frequent crashes
                </li>
                <li style={{ marginBottom: '10px', paddingLeft: '25px', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0, color: '#ff6b6b' }}>✗</span> Outdated technology
                </li>
                <li style={{ marginBottom: '10px', paddingLeft: '25px', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0, color: '#ff6b6b' }}>✗</span> Poor productivity
                </li>
              </ul>
            </div>
            <div style={{
              backgroundColor: '#e8f5e9',
              padding: '30px',
              borderRadius: '8px',
              borderLeft: '5px solid #4caf50'
            }}>
              <h3 style={{ color: '#4caf50', marginBottom: '20px' }}>After Upgrade</h3>
              <ul style={{ listStyleType: 'none', padding: 0 }}>
                <li style={{ marginBottom: '10px', paddingLeft: '25px', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0, color: '#4caf50' }}>✓</span> Blazing fast speed
                </li>
                <li style={{ marginBottom: '10px', paddingLeft: '25px', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0, color: '#4caf50' }}>✓</span> Reliable performance
                </li>
                <li style={{ marginBottom: '10px', paddingLeft: '25px', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0, color: '#4caf50' }}>✓</span> Modern technology
                </li>
                <li style={{ marginBottom: '10px', paddingLeft: '25px', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0, color: '#4caf50' }}>✓</span> Maximum productivity
                </li>
              </ul>
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <button 
              onClick={() => navigate('/services')}
              style={{
                padding: '15px 40px',
                backgroundColor: '#0066ff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                fontSize: '1.1rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                fontWeight: 'bold'
              }}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = '#0052cc';
                e.target.style.transform = 'scale(1.05)';
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = '#0066ff';
                e.target.style.transform = 'scale(1)';
              }}
            >
              Upgrade Now
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section style={{ padding: '60px 20px', backgroundColor: '#0066ff', color: 'white' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ marginBottom: '20px', fontSize: '2rem' }}>Stay Updated</h2>
          <p style={{ marginBottom: '30px', fontSize: '1.1rem' }}>Subscribe for exclusive deals and tech news in Cameroon</p>
          
          {isSubscribed ? (
            <div style={{
              backgroundColor: 'rgba(255,255,255,0.2)',
              padding: '20px',
              borderRadius: '8px',
              marginBottom: '20px'
            }}>
              <h3 style={{ marginBottom: '10px' }}>Thank You for Subscribing!</h3>
              <p>You'll receive our best deals directly to your inbox.</p>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address" 
                required
                style={{
                  padding: '15px 20px',
                  border: 'none',
                  borderRadius: '4px 0 0 4px',
                  width: '300px',
                  fontSize: '1rem'
                }}
              />
              <button 
                type="submit"
                style={{
                  padding: '15px 30px',
                  backgroundColor: '#ff4757',
                  color: 'white',
                  border: 'none',
                  borderRadius: '0 4px 4px 0',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#ff6b81'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#ff4757'}
              >
                Subscribe
              </button>
            </form>
          )}
          
          <p style={{ fontSize: '0.8rem', opacity: 0.8 }}>We respect your privacy. Unsubscribe at any time.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;