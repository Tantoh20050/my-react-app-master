import React, { useState } from 'react';
import { FiShoppingCart, FiStar, FiCheck } from 'react-icons/fi';

// Currency formatter for Cameroon XAF
const formatXAF = (usdAmount) => {
  const xafAmount = Math.round(usdAmount * 600); // 1 USD ≈ 600 XAF
  return `XAF ${xafAmount.toLocaleString('en-CM')}`;
};

const Laptops = ({ addToCart }) => {
  const [increasedRatings, setIncreasedRatings] = useState({});
  const [addedItems, setAddedItems] = useState({});
  const [showSuccess, setShowSuccess] = useState(null);

  const handleStarClick = (brandIndex, laptopId, currentRating) => {
    setIncreasedRatings(prev => {
      const key = `${brandIndex}-${laptopId}`;
      const newRating = prev[key] 
        ? Math.min((prev[key] + 0.1), 5.0)
        : Math.min((currentRating + 0.1), 5.0);
      return { ...prev, [key]: parseFloat(newRating.toFixed(1)) };
    });
  };

  const handleAddToCart = (laptop) => {
    if (typeof addToCart !== 'function') {
      console.error('addToCart function not provided');
      return;
    }

    const cartItem = {
      ...laptop,
      quantity: 1,
      addedAt: new Date().toISOString()
    };

    addToCart(cartItem);
    setAddedItems(prev => ({ ...prev, [laptop.id]: true }));
    setShowSuccess(laptop.id);
    setTimeout(() => setShowSuccess(null), 2000);
  };

  const laptopBrands = [
    {
      brand: 'Dell',
      laptops: [
        {
          id: 1,
          model: 'XPS 15',
          price: 1499.99,
          image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45',
          specs: {
            generation: '11th Gen',
            processor: 'Intel Core i7-11800H',
            cores: 'Octa Core',
            ram: '16GB DDR4',
            storage: '512GB SSD',
            display: '15.6" FHD+ Touch',
            graphics: 'NVIDIA GTX 1650 Ti',
            battery: '86Whr',
            weight: '4.5 lbs (2.04kg)'
          },
          rating: 4.8
        },
        {
          id: 2,
          model: 'XPS 13',
          price: 1299.99,
          image: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6',
          specs: {
            generation: '11th Gen',
            processor: 'Intel Core i7-1165G7',
            cores: 'Quad Core',
            ram: '16GB LPDDR4x',
            storage: '512GB SSD',
            display: '13.4" FHD+ Touch',
            graphics: 'Intel Iris Xe',
            battery: '52Whr',
            weight: '2.8 lbs (1.27kg)'
          },
          rating: 4.7
        },
        {
          id: 3,
          model: 'Inspiron 15',
          price: 799.99,
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrUKYE_sUlTuYyooXlhkJIfwdun3puPL5MVA&s',
          specs: {
            generation: '11th Gen',
            processor: 'Intel Core i5-1135G7',
            cores: 'Quad Core',
            ram: '8GB DDR4',
            storage: '256GB SSD',
            display: '15.6" FHD Touch',
            graphics: 'Intel UHD',
            battery: '41Whr',
            weight: '3.65 lbs (1.66kg)'
          },
          rating: 4.3
        },
        {
          id: 4,
          model: 'Alienware m15 R6',
          price: 2199.99,
          image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45',
          specs: {
            generation: '11th Gen',
            processor: 'Intel Core i9-11900H',
            cores: 'Octa Core',
            ram: '32GB DDR4',
            storage: '2TB NVMe SSD',
            display: '15.6" QHD 240Hz',
            graphics: 'NVIDIA RTX 3080',
            battery: '86Whr',
            weight: '5.34 lbs (2.42kg)'
          },
          rating: 4.9
        }
      ]
    },
    {
      brand: 'HP',
      laptops: [
        {
          id: 5,
          model: 'Spectre x360 14',
          price: 1399.99,
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ63RmwbQaLHS5tlHL4hBPYCmMA1T71lY9ng8BeoJfcMUThu1zt1lOqUE8Nxu7NU11kpbA&usqp=CAU',
          specs: {
            generation: '11th Gen',
            processor: 'Intel Core i7-1165G7',
            cores: 'Quad Core',
            ram: '16GB LPDDR4x',
            storage: '1TB NVMe SSD',
            display: '13.5" 3K2K OLED',
            graphics: 'Intel Iris Xe',
            battery: '66Whr',
            weight: '2.95 lbs (1.34kg)'
          },
          rating: 4.7
        },
        {
          id: 6,
          model: 'Omen 15',
          price: 1599.99,
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqH3mJIpz2vF93BrwyTjGCaswEzBLac8Ra-Qph_dyUplXPwUDreVLJqjcuRDR3M6Q8gds&usqp=CAU',
          specs: {
            generation: 'AMD Ryzen 5000',
            processor: 'Ryzen 7 5800H',
            cores: 'Octa Core',
            ram: '16GB DDR4',
            storage: '1TB NVMe SSD',
            display: '15.6" QHD 165Hz',
            graphics: 'NVIDIA RTX 3070',
            battery: '70.9Whr',
            weight: '5.4 lbs (2.45kg)'
          },
          rating: 4.8
        },
        {
          id: 7,
          model: 'Pavilion 15',
          price: 899.99,
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwc_F_g_upGg6HC3CZd4bzTEs1QJAKOgesvg&s',
          specs: {
            generation: '11th Gen',
            processor: 'Intel Core i5-1135G7',
            cores: 'Quad Core',
            ram: '8GB DDR4',
            storage: '512GB NVMe SSD',
            display: '15.6" FHD IPS',
            graphics: 'Intel Iris Xe',
            battery: '41Whr',
            weight: '3.86 lbs (1.75kg)'
          },
          rating: 4.4
        },
        {
          id: 8,
          model: 'Envy 14',
          price: 1299.99,
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUe4QYEys9_hqwQ0WBOeQBKsMvRcJAFFLh1g&s',
          specs: {
            generation: '11th Gen',
            processor: 'Intel Core i7-1165G7',
            cores: 'Quad Core',
            ram: '16GB LPDDR4x',
            storage: '1TB NVMe SSD',
            display: '14" FHD IPS',
            graphics: 'Intel Iris Xe',
            battery: '63Whr',
            weight: '3.09 lbs (1.4kg)'
          },
          rating: 4.6
        }
      ]
    },
    {
      brand: 'Lenovo',
      laptops: [
        {
          id: 9,
          model: 'ThinkPad X1 Carbon Gen 9',
          price: 1799.99,
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1xRbLcoIBmo2e70IDaIO-4SRjrWXfI-4xyg&s',
          specs: {
            generation: '11th Gen',
            processor: 'Intel Core i7-1165G7',
            cores: 'Quad Core',
            ram: '16GB LPDDR4x',
            storage: '1TB NVMe SSD',
            display: '14" 4K UHD IPS',
            graphics: 'Intel Iris Xe',
            battery: '57Whr',
            weight: '2.49 lbs (1.13kg)'
          },
          rating: 4.8
        },
        {
          id: 10,
          model: 'Legion 5 Pro',
          price: 1599.99,
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7hMNTMUwl1FiUtF8BNbdrKxdXz9Tjcgd9bg&s',
          specs: {
            generation: 'AMD Ryzen 5000',
            processor: 'Ryzen 7 5800H',
            cores: 'Octa Core',
            ram: '16GB DDR4',
            storage: '1TB NVMe SSD',
            display: '16" QHD 165Hz IPS',
            graphics: 'NVIDIA RTX 3060',
            battery: '80Whr',
            weight: '5.5 lbs (2.49kg)'
          },
          rating: 4.7
        },
        {
          id: 11,
          model: 'IdeaPad 5',
          price: 749.99,
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFypBK3YKbp-HhMUq5Ru9BWfQ3yyj-LEa1QQ&s',
          specs: {
            generation: '11th Gen',
            processor: 'Intel Core i5-1135G7',
            cores: 'Quad Core',
            ram: '8GB DDR4',
            storage: '512GB NVMe SSD',
            display: '15.6" FHD IPS',
            graphics: 'Intel Iris Xe',
            battery: '45Whr',
            weight: '3.66 lbs (1.66kg)'
          },
          rating: 4.5
        },
        {
          id: 12,
          model: 'Yoga 9i',
          price: 1399.99,
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNP4f5hWJzBaeZ2ZAdT6-nGp7f_CZKjFBXMw&s',
          specs: {
            generation: '11th Gen',
            processor: 'Intel Core i7-1165G7',
            cores: 'Quad Core',
            ram: '16GB LPDDR4x',
            storage: '1TB NVMe SSD',
            display: '14" 4K UHD OLED Touch',
            graphics: 'Intel Iris Xe',
            battery: '60Whr',
            weight: '3.09 lbs (1.4kg)'
          },
          rating: 4.6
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
      }}>Premium Laptop Collection</h1>
      
      {laptopBrands.map((brand, brandIndex) => (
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
            }}>Explore {brand.brand}'s latest models with cutting-edge technology</div>
          </div>
          
          <div style={{
            display: 'flex',
            overflowX: 'auto',
            gap: '20px',
            paddingBottom: '20px',
            scrollbarWidth: 'thin',
            scrollbarColor: '#ddd transparent'
          }}>
            {brand.laptops.map((laptop) => {
              const ratingKey = `${brandIndex}-${laptop.id}`;
              const displayedRating = increasedRatings[ratingKey] || laptop.rating;
              const isAdded = addedItems[laptop.id];
              const isShowingSuccess = showSuccess === laptop.id;
              
              return (
                <div key={laptop.id} style={{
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
                      src={laptop.image} 
                      alt={`${brand.brand} ${laptop.model}`} 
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
                      onClick={() => handleStarClick(brandIndex, laptop.id, laptop.rating)}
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
                    }}>{laptop.model}</h3>
                    <div style={{
                      fontSize: '22px',
                      fontWeight: 'bold',
                      color: '#2a6496',
                      marginBottom: '15px'
                    }}>{formatXAF(laptop.price)}</div>
                    
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '10px',
                      marginBottom: '20px'
                    }}>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '12px', color: '#666' }}>Processor:</span>
                        <span style={{ fontSize: '14px', fontWeight: '500' }}>{laptop.specs.processor}</span>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '12px', color: '#666' }}>RAM:</span>
                        <span style={{ fontSize: '14px', fontWeight: '500' }}>{laptop.specs.ram}</span>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '12px', color: '#666' }}>Storage:</span>
                        <span style={{ fontSize: '14px', fontWeight: '500' }}>{laptop.specs.storage}</span>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '12px', color: '#666' }}>Display:</span>
                        <span style={{ fontSize: '14px', fontWeight: '500' }}>{laptop.specs.display}</span>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => handleAddToCart(laptop)}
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

export default Laptops;