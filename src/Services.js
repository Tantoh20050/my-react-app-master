import React, { useState } from 'react';
import { 
  FiMessageSquare, 
  FiShoppingCart, 
  FiDollarSign, 
  FiSend, 
  FiPlus, 
  FiTrash2,
  FiCheck,
  FiX
} from 'react-icons/fi';

// Currency formatter for Cameroon XAF
const formatXAF = (usdAmount) => {
  const xafAmount = Math.round(usdAmount * 600); // 1 USD ≈ 600 XAF
  return `XAF ${xafAmount.toLocaleString('en-CM')}`;
};

const Services = ({ addToCart = () => {}, cart = [] }) => {
  const [selectedCategory, setSelectedCategory] = useState('laptops');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [customProduct, setCustomProduct] = useState('');
  const [customPrice, setCustomPrice] = useState('');
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [message, setMessage] = useState('');
  const [showCart, setShowCart] = useState(false);
  const [addedItems, setAddedItems] = useState({});
  const [showSuccess, setShowSuccess] = useState(null);

  const products = {
    laptops: [
      { 
        id: 1, 
        name: 'Dell XPS 15', 
        price: 1499.99,
        image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45'
      },
      { 
        id: 2, 
        name: 'MacBook Pro 14"', 
        price: 1999.99,
        image: 'https://thesweetsetup.com/wp-content/uploads/2021/11/M1-Pro-MacBook-Pro-9.jpg'
      },
      { 
        id: 3, 
        name: 'HP Spectre x360', 
        price: 1299.99,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ63RmwbQaLHS5tlHL4hBPYCmMA1T71lY9ng8BeoJfcMUThu1zt1lOqUE8Nxu7NU11kpbA&usqp=CAU'
      }
    ],
    desktops: [
      { 
        id: 4, 
        name: 'Dell XPS Desktop', 
        price: 1299.99,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQktJUbWyb5o6UdOmMyN4UH2OKClCZg6dYTHg&s'
      },
      { 
        id: 5, 
        name: 'iMac 24"', 
        price: 1499.99,
        image: 'https://cdn.mos.cms.futurecdn.net/LBjdeVmH2C7KYspZBFH2hU.jpg'
      },
      { 
        id: 6, 
        name: 'HP Omen 30L', 
        price: 1799.99,
        image: 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6402/6402514_rd.jpg;maxHeight=640;maxWidth=250?format=webp'
      }
    ],
    accessories: [
      { 
        id: 7, 
        name: 'Wireless Keyboard', 
        price: 79.99,
        image: 'https://zebronics.com/cdn/shop/products/ZEB-K5000MW-pic1.jpg?v=1648026336'
      },
      { 
        id: 8, 
        name: 'Gaming Mouse', 
        price: 59.99,
        image: 'https://images.unsplash.com/photo-1527814050087-3793815479db'
      },
      { 
        id: 9, 
        name: 'Headset', 
        price: 399.99,
        image: 'https://resource.logitechg.com/w_692,c_lpad,ar_4:3,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/gaming/en/products/g433/g433-gallery-black-1.png?v=1'
      }
    ]
  };

  const currentProducts = products[selectedCategory] || [];

  const handleAddToCart = (product) => {
    const cartItem = {
      id: product.id || Date.now(),
      name: product.name || 'Custom Product',
      price: typeof product.price === 'number' ? product.price : 0,
      quantity: 1,
      image: product.image || 'https://via.placeholder.com/150',
      addedAt: new Date().toISOString()
    };
    addToCart(cartItem);
    setAddedItems(prev => ({ ...prev, [cartItem.id]: true }));
    setShowSuccess(cartItem.id);
    setTimeout(() => setShowSuccess(null), 2000);
  };

  const CustomOrderForm = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({});

    const validateForm = () => {
      const newErrors = {};
      if (!customProduct.trim()) newErrors.product = 'Product description is required';
      if (!customPrice) newErrors.price = 'Budget is required';
      else if (isNaN(customPrice)) newErrors.price = 'Must be a valid number';
      else if (parseFloat(customPrice) <= 0) newErrors.price = 'Must be greater than 0';
      
      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      if (!validateForm()) return;
      
      setIsSubmitting(true);
      
      try {
        const customItem = {
          id: Date.now(),
          name: customProduct,
          price: parseFloat(customPrice),
          quantity: 1,
          image: 'https://via.placeholder.com/150',
          addedAt: new Date().toISOString(),
          isCustom: true,
          notes: message
        };
        
        handleAddToCart(customItem);
        setCustomProduct('');
        setCustomPrice('');
        setMessage('');
        setShowCustomForm(false);
      } catch (error) {
        console.error('Error adding custom order:', error);
      } finally {
        setIsSubmitting(false);
      }
    };

    const handlePriceChange = (e) => {
      const value = e.target.value;
      if (value === '' || /^\d*\.?\d*$/.test(value)) {
        setCustomPrice(value);
        if (errors.price) setErrors(prev => ({ ...prev, price: '' }));
      }
    };

    return (
      <div style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '8px',
        boxShadow: '0 5px 20px rgba(0,0,0,0.2)',
        zIndex: 1001,
        width: '90%',
        maxWidth: '400px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px'
        }}>
          <h3 style={{ margin: 0 }}>Custom Order</h3>
          <button 
            onClick={() => {
              setShowCustomForm(false);
              setErrors({});
            }}
            style={{
              backgroundColor: 'transparent',
              border: 'none',
              color: '#666',
              cursor: 'pointer',
              fontSize: '1.2rem'
            }}
          >
            <FiX />
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '15px' }}>
            <label style={{
              display: 'block',
              marginBottom: '5px',
              fontWeight: '500'
            }}>
              Product Description *
            </label>
            <input
              type="text"
              value={customProduct}
              onChange={(e) => {
                setCustomProduct(e.target.value);
                if (errors.product) setErrors(prev => ({ ...prev, product: '' }));
              }}
              placeholder="e.g., Gaming PC with 32GB RAM"
              style={{
                width: '100%',
                padding: '10px',
                border: `1px solid ${errors.product ? '#f44336' : '#ddd'}`,
                borderRadius: '4px',
                fontSize: '1rem'
              }}
            />
            {errors.product && (
              <p style={{ color: '#f44336', fontSize: '0.8rem', margin: '5px 0 0' }}>
                {errors.product}
              </p>
            )}
          </div>
          
          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block',
              marginBottom: '5px',
              fontWeight: '500'
            }}>
              Your Budget (USD) *
            </label>
            <input
              type="text"
              value={customPrice}
              onChange={handlePriceChange}
              placeholder="e.g., 1200.50"
              style={{
                width: '100%',
                padding: '10px',
                border: `1px solid ${errors.price ? '#f44336' : '#ddd'}`,
                borderRadius: '4px',
                fontSize: '1rem'
              }}
            />
            {errors.price && (
              <p style={{ color: '#f44336', fontSize: '0.8rem', margin: '5px 0 0' }}>
                {errors.price}
              </p>
            )}
            <p style={{ fontSize: '0.85rem', color: '#666', margin: '5px 0 0' }}>
              Approximate XAF: {customPrice ? formatXAF(parseFloat(customPrice)) : '--'}
            </p>
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{
              display: 'block',
              marginBottom: '5px',
              fontWeight: '500'
            }}>
              Additional Notes (Optional)
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Special requirements, preferred brands, etc."
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '1rem',
                minHeight: '80px'
              }}
            />
          </div>
          
          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              width: '100%',
              padding: '12px',
              backgroundColor: isSubmitting ? '#aaa' : '#0066ff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              fontSize: '1rem',
              fontWeight: '500',
              transition: 'all 0.3s ease',
              ':hover': {
                backgroundColor: isSubmitting ? '#aaa' : '#0052cc'
              }
            }}
          >
            {isSubmitting ? 'Adding...' : 'Add to Cart'}
          </button>
        </form>
      </div>
    );
  };

  const CartDisplay = () => (
    <div style={{
      position: 'fixed',
      right: '20px',
      top: '80px',
      backgroundColor: 'white',
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '20px',
      zIndex: 1000,
      boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
      width: '300px',
      maxHeight: '80vh',
      overflowY: 'auto'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '15px'
      }}>
        <h3 style={{ color: '#0066ff' }}>Your Cart</h3>
        <button 
          onClick={() => setShowCart(false)}
          style={{
            backgroundColor: 'transparent',
            border: 'none',
            color: '#666',
            cursor: 'pointer',
            fontSize: '1.2rem'
          }}
        >
          ×
        </button>
      </div>
      
      {cart.length === 0 ? (
        <p style={{ color: '#666', textAlign: 'center' }}>Your cart is empty</p>
      ) : (
        <>
          <ul style={{ listStyle: 'none', padding: 0, marginBottom: '20px' }}>
            {cart.map((item, idx) => {
              const price = typeof item.price === 'number' ? item.price : 0;
              const quantity = typeof item.quantity === 'number' ? item.quantity : 1;
              
              return (
                <li 
                  key={`${item.id}-${idx}`}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 0',
                    borderBottom: '1px solid #eee'
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontWeight: '500' }}>{item.name || 'Unnamed Product'}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <p style={{
                        margin: 0,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px',
                        color: '#0066ff',
                        fontSize: '0.9rem'
                      }}>
                        {formatXAF(price)}
                      </p>
                      <p style={{ margin: 0 }}>Qty: {quantity}</p>
                    </div>
                    {item.isCustom && (
                      <p style={{ 
                        margin: '5px 0 0',
                        fontSize: '0.8rem',
                        color: '#666',
                        fontStyle: 'italic'
                      }}>
                        (Custom Order)
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => {
                      const newCart = cart.filter((_, i) => i !== idx);
                      addToCart(newCart);
                    }}
                    style={{
                      backgroundColor: 'transparent',
                      border: 'none',
                      color: '#f44336',
                      cursor: 'pointer',
                      fontSize: '1rem',
                      padding: '5px',
                      marginLeft: '10px'
                    }}
                  >
                    <FiTrash2 />
                  </button>
                </li>
              );
            })}
          </ul>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '10px',
            paddingTop: '10px',
            borderTop: '1px solid #ddd'
          }}>
            <p style={{ fontWeight: 'bold', margin: 0 }}>Total:</p>
            <p style={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              fontWeight: 'bold',
              color: '#0066ff',
              margin: 0
            }}>
              {formatXAF(cart.reduce((sum, item) => {
                const price = typeof item.price === 'number' ? item.price : 0;
                const quantity = typeof item.quantity === 'number' ? item.quantity : 1;
                return sum + (price * quantity);
              }, 0))}
            </p>
          </div>
          <button 
            style={{
              width: '100%',
              padding: '12px',
              backgroundColor: '#4caf50',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              marginTop: '15px',
              transition: 'all 0.3s ease',
              ':hover': {
                backgroundColor: '#3d8b40'
              }
            }}
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );

  return (
    <div style={{
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '20px',
      position: 'relative'
    }}>
      {showCustomForm && (
        <>
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 1000
          }} />
          <CustomOrderForm />
        </>
      )}
      
      <h2 style={{
        color: '#0066ff',
        textAlign: 'center',
        marginBottom: '30px',
        fontSize: '2rem'
      }}>Our Services</h2>
      
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '10px',
        marginBottom: '30px',
        flexWrap: 'wrap'
      }}>
        <button 
          onClick={() => setSelectedCategory('laptops')}
          style={{
            padding: '10px 20px',
            backgroundColor: selectedCategory === 'laptops' ? '#0066ff' : '#f0f0f0',
            color: selectedCategory === 'laptops' ? 'white' : '#333',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
        >
          Laptops
        </button>
        <button 
          onClick={() => setSelectedCategory('desktops')}
          style={{
            padding: '10px 20px',
            backgroundColor: selectedCategory === 'desktops' ? '#0066ff' : '#f0f0f0',
            color: selectedCategory === 'desktops' ? 'white' : '#333',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
        >
          Desktops
        </button>
        <button 
          onClick={() => setSelectedCategory('accessories')}
          style={{
            padding: '10px 20px',
            backgroundColor: selectedCategory === 'accessories' ? '#0066ff' : '#f0f0f0',
            color: selectedCategory === 'accessories' ? 'white' : '#333',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
        >
          Accessories
        </button>
        <button 
          onClick={() => setShowCustomForm(true)}
          style={{
            padding: '10px 20px',
            backgroundColor: '#4caf50',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '5px'
          }}
        >
          <FiPlus /> Custom Order
        </button>
        <button 
          onClick={() => setShowCart(!showCart)}
          style={{
            padding: '10px 20px',
            backgroundColor: '#ff9800',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            position: 'relative'
          }}
        >
          <FiShoppingCart /> Cart 
          <span style={{
            position: 'absolute',
            top: '-8px',
            right: '-8px',
            backgroundColor: '#f44336',
            color: 'white',
            borderRadius: '50%',
            width: '20px',
            height: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.8rem'
          }}>
            {cart.reduce((sum, item) => sum + (item.quantity || 0), 0)}
          </span>
        </button>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '20px',
        marginBottom: '30px'
      }}>
        {currentProducts.map(product => (
          <div key={product.id} style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '15px',
            transition: 'transform 0.3s ease',
            ':hover': {
              transform: 'translateY(-5px)',
              boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
            }
          }}>
            <img 
              src={product.image} 
              alt={product.name} 
              style={{ 
                width: '100%', 
                height: '150px', 
                objectFit: 'cover',
                borderRadius: '4px',
                marginBottom: '15px'
              }} 
              onError={(e) => {
                e.target.onerror = null; 
                e.target.src = 'https://via.placeholder.com/150';
              }}
            />
            <h3 style={{ marginBottom: '10px', fontSize: '1.2rem' }}>{product.name}</h3>
            <p style={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              marginBottom: '15px',
              fontWeight: 'bold',
              color: '#0066ff'
            }}>
              {formatXAF(product.price)}
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button 
                onClick={() => setSelectedProduct(product)}
                style={{
                  padding: '8px 15px',
                  backgroundColor: '#f0f0f0',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  ':hover': {
                    backgroundColor: '#0066ff',
                    color: 'white'
                  }
                }}
              >
                Details
              </button>
              <button 
                onClick={() => handleAddToCart(product)}
                style={{
                  padding: '8px 15px',
                  backgroundColor: addedItems[product.id] ? '#4CAF50' : '#0066ff',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: addedItems[product.id] ? 'default' : 'pointer',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  ':hover': {
                    backgroundColor: addedItems[product.id] ? '#4CAF50' : '#0052cc'
                  }
                }}
              >
                {addedItems[product.id] ? <FiCheck /> : <FiShoppingCart />}
                {addedItems[product.id] ? 'Added' : 'Add to Cart'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {showCart && <CartDisplay />}
    </div>
  );
};

export default Services;