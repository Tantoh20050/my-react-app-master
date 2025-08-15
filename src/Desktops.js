import React, { useState } from 'react';
import { FiShoppingCart, FiStar, FiCheck } from 'react-icons/fi';

// Currency formatter for Cameroon XAF
const formatXAF = (usdAmount) => {
  const xafAmount = Math.round(usdAmount * 600); // 1 USD ≈ 600 XAF
  return `XAF ${xafAmount.toLocaleString('en-CM')}`;
};

const Desktops = ({ addToCart }) => {
  const [increasedRatings, setIncreasedRatings] = useState({});
  const [addedItems, setAddedItems] = useState({});
  const [showSuccess, setShowSuccess] = useState(null);

  const handleStarClick = (brandIndex, desktopId, currentRating) => {
    setIncreasedRatings(prev => {
      const key = `${brandIndex}-${desktopId}`;
      const newRating = prev[key] 
        ? Math.min((prev[key] + 0.1), 5.0)
        : Math.min((currentRating + 0.1), 5.0);
      return { ...prev, [key]: parseFloat(newRating.toFixed(1)) };
    });
  };

  const handleAddToCart = (desktop) => {
    if (typeof addToCart !== 'function') {
      console.error('addToCart function not provided');
      return;
    }

    const cartItem = {
      ...desktop,
      quantity: 1,
      addedAt: new Date().toISOString()
    };

    addToCart(cartItem);
    setAddedItems(prev => ({ ...prev, [desktop.id]: true }));
    setShowSuccess(desktop.id);
    setTimeout(() => setShowSuccess(null), 2000);
  };

  const desktopBrands = [
    {
      brand: 'Dell',
      desktops: [
        {
          id: 1,
          model: 'XPS 8940',
          price: 1299.99,
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeYXpe2cSOpJt40eKVI6rbHR_K-iuJ7uuTew&s',
          specs: {
            processor: 'Intel Core i7-11700',
            cores: 'Octa Core',
            ram: '16GB DDR4',
            storage: '512GB SSD + 1TB HDD',
            graphics: 'NVIDIA GTX 1660 Ti',
            ports: '10 USB ports, HDMI, DisplayPort',
            weight: '15.4 lbs (7kg)'
          },
          rating: 4.7
        },
        {
          id: 2,
          model: 'Alienware Aurora R12',
          price: 2199.99,
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxoJzc2AYyrNAgiRIc0Q62a5enBs3plHMPJbeVcB7reg78-ZcdhrTaVLdFAPb99i8y74w&usqp=CAU',
          specs: {
            processor: 'Intel Core i9-11900KF',
            cores: 'Octa Core',
            ram: '32GB DDR4',
            storage: '1TB SSD + 2TB HDD',
            graphics: 'NVIDIA RTX 3080',
            ports: '12 USB ports, HDMI, DisplayPort',
            weight: '30.9 lbs (14kg)'
          },
          rating: 4.9
        },
        {
          id: 3,
          model: 'Inspiron Desktop',
          price: 799.99,
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWAh3u3CPr_lIoyue9NDYzqdcTlP6XP2Sp8w&s',
          specs: {
            processor: 'Intel Core i5-11400', 
            cores: 'Hexa Core',
            ram: '8GB DDR4',
            storage: '256GB SSD + 1TB HDD',
            graphics: 'Intel UHD Graphics 730',
            ports: '6 USB ports, HDMI, Ethernet',
            weight: '12.1 lbs (5.5kg)',
          },
          rating: 4.2   
        },
        {
          id: 4,
          model: 'OptiPlex 7090',
          price: 999.99,
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQTNlY677xfXgUIcmhPJYmjzjXlKDAtEkKOw&s',
          specs: {
            processor: 'Intel Core i7-11700', 
            cores: 'Octa Core',
            ram: '16GB DDR4',
            storage: '512GB SSD + 1TB HDD',
            graphics: 'Intel UHD Graphics 750',
            ports: '8 USB ports, HDMI, DisplayPort',
            weight: '14.3 lbs (6.5kg)',
          },
          rating: 4.5
        }
      ]
    },
    {
      brand: 'HP',
      desktops: [
        {
          id: 5,
          model: 'Pavilion Gaming Desktop',
          price: 999.99,
          image: 'https://i5.walmartimages.com/seo/HP-Desktop-Computer-Core-i5-13400-12GB-512GB-SSD-Black-M01-F3003W_9aeb0d55-ae93-492c-8a57-4c0a7c8c72cd.ac2089cb22ab1f6638f7901c9a468876.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF',
          specs: {
            processor: 'AMD Ryzen 5 5600G',
            cores: 'Hexa Core',
            ram: '8GB DDR4',
            storage: '256GB SSD + 1TB HDD',
            graphics: 'NVIDIA GTX 1650',
            ports: '8 USB ports, HDMI, DisplayPort',
            weight: '13.2 lbs (6kg)'
          },
          rating: 4.4
        },
        {
          id: 6,
          model: 'OMEN 30L Desktop',
          price: 1799.99,
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS551L_t2mpY0iNn2_ShWCUsSwg5MecHFWHsQ&s',
          specs: {
            processor: 'Intel Core i7-10700K',
            cores: 'Octa Core',
            ram: '16GB DDR4',
            storage: '512GB SSD + 2TB HDD',
            graphics: 'NVIDIA RTX 2070 SUPER',
            ports: '10 USB ports, HDMI, DisplayPort',
            weight: '28.7 lbs (13kg)'
          },
          rating: 4.8
        },
        {
          id: 7,
          model: 'Elite Series Desktop',
          price: 1299.99,
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjgIsweuErdCaydyl9hkczCFaY5TwJUZdolQ&s',
          specs: {
            processor: 'Intel Core i5-10600K',
            cores: 'Hexa Core',
            ram: '16GB DDR4',
            storage: '512GB SSD + 1TB HDD',
            graphics: 'NVIDIA GTX 1660 SUPER',
            ports: '8 USB ports, HDMI, DisplayPort',
            weight: '15.6 lbs (7.1kg)'
          },
          rating: 4.6
        },
        {
          id: 8,
          model: 'ProDesk 600 G6',
          price: 899.99,
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIaSo0bnYK9mgv7Ifcd2eLburU1VmzWBe39w&s',
          specs: {
            processor: 'Intel Core i5-10500',
            cores: 'Hexa Core',
            ram: '8GB DDR4',
            storage: '256GB SSD + 1TB HDD',
            graphics: 'Intel UHD Graphics 630',
            ports: '6 USB ports, HDMI, DisplayPort',
            weight: '12.3 lbs (5.6kg)'
          },
          rating: 4.3
        }  
      ]
    },
    {
      brand: 'Apple',
      desktops: [
        {
          id: 9,
          model: 'iMac 24"',
          price: 1499.99,
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8xwzUK7kVQkV-RXKJJzj5MPGjnIMl9rjbCQ&s',
          specs: {
            processor: 'Apple M1',
            cores: 'Octa Core',
            ram: '8GB Unified Memory',
            storage: '256GB SSD',
            graphics: '7-core GPU',
            ports: '4 USB-C ports, Ethernet',
            weight: '9.88 lbs (4.48kg)'
          },
          rating: 4.6
        },
        {
          id: 10,
          model: 'Mac Pro',
          price: 5999.99,
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrYUHIl4PvYQZUpS5SNkTFsOWFnrrLZ5EWIA&s',
          specs: {
            processor: 'Intel Xeon W-3275M',
            cores: '28-Core',
            ram: '32GB DDR4 ECC',
            storage: '1TB SSD',
            graphics: 'AMD Radeon Pro 580X',
            ports: '12 USB ports, HDMI, Thunderbolt',
            weight: '39.7 lbs (18kg)'
          },
          rating: 4.8
        },
        {
          id: 11,
          model: 'Mac mini',
          price: 699.99,
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkoaRw4aJNa8PC5w_RKHoHsuyyejlgTofBCg&s',
          specs: {
            processor: 'Apple M1',
            cores: 'Octa Core',
            ram: '8GB Unified Memory',
            storage: '256GB SSD',
            graphics: '8-core GPU',
            ports: '2 USB-C ports, HDMI, Ethernet',
            weight: '2.6 lbs (1.2kg)'
          },
          rating: 4.5
        },
        {
          id: 12,
          model: 'iMac Pro',
          price: 4999.99,
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvpouwZa7KKjciy7Baw8UmxPeOlX11SheBOQ&s',
          specs: {
            processor: 'Intel Xeon W-2140B',
            cores: '10-Core',
            ram: '32GB DDR4 ECC',
            storage: '1TB SSD',
            graphics: 'AMD Radeon Pro Vega 56',
            ports: '4 USB-C ports, Ethernet, SDXC card slot',
            weight: '21.5 lbs (9.8kg)'
          },
          rating: 4.7
        }
      ]
    }
  ];

  return (
    <div style={{
      padding: '20px',
      maxWidth: '1200px',
      margin: '0 auto'
    }}>
      <h1 style={{
        textAlign: 'center',
        marginBottom: '40px',
        color: '#333'
      }}>Premium Desktop Collection</h1>
      
      {desktopBrands.map((brand, brandIndex) => (
        <section key={brand.brand} style={{ marginBottom: '40px' }}>
          <div style={{
            marginBottom: '20px',
            paddingBottom: '10px',
            borderBottom: '1px solid #eee'
          }}>
            <h2 style={{
              fontSize: '28px',
              color: '#222',
              marginBottom: '5px'
            }}>{brand.brand}</h2>
            <div style={{
              color: '#666',
              fontSize: '16px'
            }}>Explore {brand.brand}'s powerful desktop computers</div>
          </div>
          
          <div style={{
            display: 'flex',
            overflowX: 'auto',
            gap: '20px',
            paddingBottom: '20px',
            scrollbarWidth: 'thin',
            scrollbarColor: '#ddd transparent'
          }}>
            {brand.desktops.map((desktop) => {
              const ratingKey = `${brandIndex}-${desktop.id}`;
              const displayedRating = increasedRatings[ratingKey] || desktop.rating;
              const isAdded = addedItems[desktop.id];
              const isShowingSuccess = showSuccess === desktop.id;
              
              return (
                <div key={desktop.id} style={{
                  minWidth: '300px',
                  border: '1px solid #eee',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                  transition: 'transform 0.3s ease',
                  transform: isShowingSuccess ? 'scale(1.02)' : 'none'
                }}>
                  <div style={{
                    position: 'relative',
                    height: '200px',
                    overflow: 'hidden',
                    background: '#f5f5f5',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <img 
                      src={desktop.image} 
                      alt={`${brand.brand} ${desktop.model}`} 
                      style={{ maxWidth: '80%', maxHeight: '80%', objectFit: 'contain' }}
                      onError={(e) => {
                        e.target.onerror = null; 
                        e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
                      }}
                    />
                    <div 
                      style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        background: 'rgba(0, 0, 0, 0.7)',
                        color: 'white',
                        padding: '5px 10px',
                        borderRadius: '20px',
                        display: 'flex',
                        alignItems: 'center',
                        fontSize: '14px',
                        cursor: 'pointer'
                      }}
                      onClick={() => handleStarClick(brandIndex, desktop.id, desktop.rating)}
                    >
                      <FiStar style={{ 
                        marginRight: '5px', 
                        color: '#ffc107',
                        transition: 'transform 0.2s'
                      }} />
                      <span>{displayedRating.toFixed(1)}</span>
                    </div>
                  </div>
                  
                  <div style={{ padding: '20px' }}>
                    <h3 style={{
                      margin: '0 0 10px',
                      fontSize: '18px',
                      color: '#333'
                    }}>{desktop.model}</h3>
                    <div style={{
                      fontSize: '22px',
                      fontWeight: 'bold',
                      color: '#2a6496',
                      marginBottom: '15px'
                    }}>{formatXAF(desktop.price)}</div>
                    
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '10px',
                      marginBottom: '20px'
                    }}>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '12px', color: '#666' }}>Processor:</span>
                        <span style={{ fontSize: '14px', fontWeight: '500' }}>{desktop.specs.processor}</span>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '12px', color: '#666' }}>RAM:</span>
                        <span style={{ fontSize: '14px', fontWeight: '500' }}>{desktop.specs.ram}</span>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '12px', color: '#666' }}>Storage:</span>
                        <span style={{ fontSize: '14px', fontWeight: '500' }}>{desktop.specs.storage}</span>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '12px', color: '#666' }}>Graphics:</span>
                        <span style={{ fontSize: '14px', fontWeight: '500' }}>{desktop.specs.graphics}</span>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => handleAddToCart(desktop)}
                      disabled={isAdded}
                      style={{
                        width: '100%',
                        padding: '12px',
                        background: isAdded ? '#4CAF50' : '#2a6496',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        fontWeight: 'bold',
                        cursor: isAdded ? 'default' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.3s ease',
                        position: 'relative'
                      }}
                    >
                      {isAdded ? (
                        <>
                          <FiCheck style={{ marginRight: '8px' }} />
                          Added to Cart
                        </>
                      ) : (
                        <>
                          <FiShoppingCart style={{ marginRight: '8px' }} />
                          Add to Cart
                        </>
                      )}
                      {isShowingSuccess && (
                        <div style={{
                          position: 'absolute',
                          bottom: '-25px',
                          left: 0,
                          right: 0,
                          textAlign: 'center',
                          fontSize: '12px',
                          color: '#4CAF50',
                          animation: 'fadeIn 0.3s ease'
                        }}>
                          Added to cart!
                        </div>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
};

export default Desktops;