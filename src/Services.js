import React, { useState } from 'react';
import { FiMessageSquare, FiShoppingCart, FiDollarSign, FiSend, FiPlus, FiTrash2 } from 'react-icons/fi';

const Services = () => {
  const [selectedCategory, setSelectedCategory] = useState('laptops');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [customProduct, setCustomProduct] = useState('');
  const [customPrice, setCustomPrice] = useState('');
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [message, setMessage] = useState('');
  const [conversation, setConversation] = useState([]);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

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
        image: 'https://images.unsplash.com/photo-1633354931133-700e745d5f1f'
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
        image: 'https://images.unsplash.com/photo-1593640408182-31c228ca3566'
      },
      { 
        id: 5, 
        name: 'iMac 24"', 
        price: 1499.99,
        image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9'
      },
      { 
        id: 6, 
        name: 'HP Omen 30L', 
        price: 1799.99,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqH3mJIpz2vF93BrwyTjGCaswEzBLac8Ra-Qph_dyUplXPwUDreVLJqjcuRDR3M6Q8gds&usqp=CAU'
      }
    ],
    accessories: [
      { 
        id: 7, 
        name: 'Wireless Keyboard', 
        price: 79.99,
        image: 'https://images.unsplash.com/photo-1558040456-fbf8ee9a6e47'
      },
      { 
        id: 8, 
        name: 'Gaming Mouse', 
        price: 59.99,
        image: 'https://images.unsplash.com/photo-1527814050087-3793815479db'
      },
      { 
        id: 9, 
        name: '4K Monitor', 
        price: 399.99,
        image: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0'
      }
    ],
    custom: []
  };

  return (
    <div style={{
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '20px'
    }}>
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
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '5px'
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
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '5px'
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
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '5px'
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
            {cart.length}
          </span>
        </button>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '20px',
        marginBottom: '30px'
      }}>
        {products[selectedCategory].map(product => (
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
              <FiDollarSign /> {product.price.toFixed(2)}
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
                onClick={() => setCart([...cart, product])}
                style={{
                  padding: '8px 15px',
                  backgroundColor: '#0066ff',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  ':hover': {
                    backgroundColor: '#0052cc'
                  }
                }}
              >
                <FiShoppingCart /> Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {showCustomForm && (
        <div style={{
          margin: '30px 0',
          padding: '20px',
          border: '1px solid #ddd',
          borderRadius: '8px',
          backgroundColor: '#f9f9f9'
        }}>
          <h3 style={{ marginBottom: '15px', color: '#4caf50' }}>Custom Order</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '20px' }}>
            <input
              type="text"
              placeholder="Product Name"
              value={customProduct}
              onChange={e => setCustomProduct(e.target.value)}
              style={{
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '1rem'
              }}
            />
            <input
              type="number"
              placeholder="Price"
              value={customPrice}
              onChange={e => setCustomPrice(e.target.value)}
              style={{
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '1rem'
              }}
            />
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={() => {
                if (customProduct && customPrice) {
                  const newProduct = {
                    id: Date.now(),
                    name: customProduct,
                    price: parseFloat(customPrice),
                    image: 'https://via.placeholder.com/150'
                  };
                  products.custom.push(newProduct);
                  setSelectedCategory('custom');
                  setShowCustomForm(false);
                  setCustomProduct('');
                  setCustomPrice('');
                }
              }}
              style={{
                padding: '10px 20px',
                backgroundColor: '#4caf50',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                ':hover': {
                  backgroundColor: '#3d8b40'
                }
              }}
            >
              Add Custom Product
            </button>
            <button 
              onClick={() => setShowCustomForm(false)}
              style={{
                padding: '10px 20px',
                backgroundColor: '#f44336',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                ':hover': {
                  backgroundColor: '#d32f2f'
                }
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {selectedProduct && (
        <div style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          backgroundColor: 'white',
          padding: '30px',
          borderRadius: '8px',
          boxShadow: '0 5px 30px rgba(0,0,0,0.2)',
          zIndex: 1000,
          maxWidth: '500px',
          width: '90%'
        }}>
          <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
            <img 
              src={selectedProduct.image} 
              alt={selectedProduct.name} 
              style={{ 
                width: '200px', 
                height: '150px', 
                objectFit: 'cover',
                borderRadius: '4px'
              }} 
            />
            <div>
              <h3 style={{ marginBottom: '10px', fontSize: '1.5rem' }}>{selectedProduct.name}</h3>
              <p style={{
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                marginBottom: '15px',
                fontWeight: 'bold',
                fontSize: '1.2rem',
                color: '#0066ff'
              }}>
                <FiDollarSign /> {selectedProduct.price.toFixed(2)}
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
            <button 
              onClick={() => setCart([...cart, selectedProduct])}
              style={{
                padding: '10px 20px',
                backgroundColor: '#0066ff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                ':hover': {
                  backgroundColor: '#0052cc'
                }
              }}
            >
              <FiShoppingCart /> Add to Cart
            </button>
            <button 
              onClick={() => setSelectedProduct(null)}
              style={{
                padding: '10px 20px',
                backgroundColor: '#f44336',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                ':hover': {
                  backgroundColor: '#d32f2f'
                }
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}

      <div style={{
        margin: '40px 0',
        padding: '20px',
        border: '1px solid #ddd',
        borderRadius: '8px',
        backgroundColor: '#f9f9f9'
      }}>
        <h3 style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          marginBottom: '20px',
          color: '#0066ff'
        }}>
          <FiMessageSquare /> Chat with us
        </h3>
        <div style={{
          border: '1px solid #ddd',
          borderRadius: '4px',
          padding: '15px',
          minHeight: '150px',
          marginBottom: '15px',
          backgroundColor: 'white',
          overflowY: 'auto',
          maxHeight: '200px'
        }}>
          {conversation.length === 0 ? (
            <p style={{ color: '#666', textAlign: 'center' }}>No messages yet. Start the conversation!</p>
          ) : (
            conversation.map((msg, idx) => (
              <div 
                key={idx}
                style={{
                  marginBottom: '10px',
                  padding: '8px 12px',
                  backgroundColor: msg.startsWith('You:') ? '#e3f2fd' : '#f5f5f5',
                  borderRadius: '4px',
                  wordBreak: 'break-word'
                }}
              >
                {msg}
              </div>
            ))
          )}
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            placeholder="Type your message..."
            value={message}
            onChange={e => setMessage(e.target.value)}
            style={{
              flex: 1,
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '1rem'
            }}
          />
          <button
            onClick={() => {
              if (message.trim()) {
                setConversation([...conversation, `You: ${message}`]);
                setMessage('');
              }
            }}
            style={{
              padding: '10px 20px',
              backgroundColor: '#0066ff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              ':hover': {
                backgroundColor: '#0052cc'
              }
            }}
          >
            <FiSend /> Send
          </button>
        </div>
      </div>

      {showCart && (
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
            <p style={{ color: '#666', textAlign: 'center' }}>No items in cart.</p>
          ) : (
            <>
              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '20px' }}>
                {cart.map((item, idx) => (
                  <li 
                    key={idx}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '10px 0',
                      borderBottom: '1px solid #eee'
                    }}
                  >
                    <div>
                      <p style={{ margin: 0, fontWeight: '500' }}>{item.name}</p>
                      <p style={{
                        margin: 0,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px',
                        color: '#0066ff',
                        fontSize: '0.9rem'
                      }}>
                        <FiDollarSign /> {item.price.toFixed(2)}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setCart(cart.filter((_, i) => i !== idx));
                      }}
                      style={{
                        backgroundColor: 'transparent',
                        border: 'none',
                        color: '#f44336',
                        cursor: 'pointer',
                        fontSize: '1rem',
                        padding: '5px'
                      }}
                    >
                      <FiTrash2 />
                    </button>
                  </li>
                ))}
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
                  <FiDollarSign /> 
                  {cart.reduce((sum, item) => sum + item.price, 0).toFixed(2)}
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
      )}
    </div>
  );
};

export default Services;