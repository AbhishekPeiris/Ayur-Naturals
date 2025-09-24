import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaShoppingCart,
  FaTrash,
  FaPlus,
  FaMinus,
  FaLeaf,
  FaCreditCard,
  FaArrowLeft,
  FaTimes,
  FaHeart
} from "react-icons/fa";

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [showRemoveModal, setShowRemoveModal] = useState(false);
  const [itemToRemove, setItemToRemove] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
    if (storedUser) {
      const cartKey = `cart_${storedUser._id || storedUser.id}`;
      setCart(JSON.parse(localStorage.getItem(cartKey)) || []);
    }
  }, []);

  const updateCart = (newCart) => {
    setCart(newCart);
    if (user) {
      const cartKey = `cart_${user._id || user.id}`;
      localStorage.setItem(cartKey, JSON.stringify(newCart));
    }
  };

  const updateQuantity = (itemId, newQty) => {
    if (newQty < 1) return;
    const updatedCart = cart.map(item =>
      item._id === itemId ? { ...item, qty: newQty } : item
    );
    updateCart(updatedCart);
  };

  const confirmRemoveItem = (itemId) => {
    const item = cart.find(item => item._id === itemId);
    setItemToRemove(item);
    setShowRemoveModal(true);
  };

  const removeItem = () => {
    if (itemToRemove) {
      const updatedCart = cart.filter(item => item._id !== itemToRemove._id);
      updateCart(updatedCart);
      setShowRemoveModal(false);
      setItemToRemove(null);
    }
  };

  const clearCart = () => {
    updateCart([]);
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const handlePayment = () => {
    localStorage.setItem(
      "pending_payment",
      JSON.stringify({
        items: cart,
        amount: total,
        type: "product",
      })
    );
    navigate("/payment", {
      state: {
        items: cart,
        amount: total,
        type: "product",
      },
    });
  };

  if (!user) {
    return (
      <div style={{
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #f8f9fa 0%, #e8f5e8 100%)",
        padding: "40px 20px"
      }}>
        <FaShoppingCart size={80} style={{ color: "#4caf50", marginBottom: "30px" }} />
        <h2 style={{ color: "#2c3e50", marginBottom: "15px", fontSize: "2rem" }}>
          Please Login to Continue
        </h2>
        <p style={{ color: "#666", marginBottom: "30px", textAlign: "center", maxWidth: "400px" }}>
          You need to be logged in to view your cart and manage your Ayurvedic wellness products.
        </p>
        <button
          onClick={() => navigate("/login")}
          style={{
            background: "linear-gradient(135deg, #4caf50 0%, #45a049 100%)",
            color: "white",
            border: "none",
            padding: "15px 30px",
            borderRadius: "25px",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.3s ease",
            boxShadow: "0 4px 15px rgba(76, 175, 80, 0.3)"
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = "translateY(-2px)";
            e.target.style.boxShadow = "0 6px 20px rgba(76, 175, 80, 0.4)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 4px 15px rgba(76, 175, 80, 0.3)";
          }}
        >
          Login Now
        </button>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f8f9fa 0%, #e8f5e8 100%)",
      padding: "20px"
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "30px",
          background: "white",
          padding: "25px 30px",
          borderRadius: "16px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <button
              onClick={() => navigate("/catalog")}
              style={{
                background: "none",
                border: "2px solid #4caf50",
                color: "#4caf50",
                padding: "10px",
                borderRadius: "50%",
                cursor: "pointer",
                transition: "all 0.3s ease",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "#4caf50";
                e.target.style.color = "white";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "none";
                e.target.style.color = "#4caf50";
              }}
            >
              <FaArrowLeft size={16} />
            </button>
            <div>
              <h1 style={{
                margin: "0",
                fontSize: "2.5rem",
                fontWeight: "700",
                color: "#2c3e50",
                display: "flex",
                alignItems: "center",
                gap: "15px"
              }}>
                <FaShoppingCart style={{ color: "#4caf50" }} />
                Your Wellness Cart
              </h1>
              <p style={{ margin: "5px 0 0 0", color: "#666", fontSize: "16px" }}>
                {itemCount} {itemCount === 1 ? 'item' : 'items'} in your natural collection
              </p>
            </div>
          </div>
          {cart.length > 0 && (
            <button
              onClick={clearCart}
              style={{
                background: "rgba(244, 67, 54, 0.1)",
                color: "#f44336",
                border: "1px solid rgba(244, 67, 54, 0.3)",
                padding: "10px 20px",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: "600",
                transition: "all 0.3s ease",
                display: "flex",
                alignItems: "center",
                gap: "8px"
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "#f44336";
                e.target.style.color = "white";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "rgba(244, 67, 54, 0.1)";
                e.target.style.color = "#f44336";
              }}
            >
              <FaTrash size={14} />
              Clear Cart
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div style={{
            background: "white",
            borderRadius: "20px",
            padding: "80px 40px",
            textAlign: "center",
            boxShadow: "0 6px 25px rgba(0,0,0,0.08)"
          }}>
            <FaLeaf size={120} style={{ color: "#4caf50", marginBottom: "30px", opacity: 0.3 }} />
            <h2 style={{ color: "#2c3e50", marginBottom: "15px", fontSize: "2rem" }}>
              Your Cart is Empty
            </h2>
            <p style={{ color: "#666", marginBottom: "40px", fontSize: "18px", maxWidth: "500px", margin: "0 auto 40px auto", lineHeight: "1.6" }}>
              Discover our collection of authentic Ayurvedic products to start your wellness journey.
            </p>
            <button
              onClick={() => navigate("/catalog")}
              style={{
                background: "linear-gradient(135deg, #4caf50 0%, #45a049 100%)",
                color: "white",
                border: "none",
                padding: "18px 40px",
                borderRadius: "25px",
                fontSize: "18px",
                fontWeight: "600",
                cursor: "pointer",
                transition: "all 0.3s ease",
                boxShadow: "0 6px 20px rgba(76, 175, 80, 0.3)",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                margin: "0 auto"
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = "translateY(-3px)";
                e.target.style.boxShadow = "0 8px 25px rgba(76, 175, 80, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 6px 20px rgba(76, 175, 80, 0.3)";
              }}
            >
              <FaLeaf size={20} />
              Explore Products
            </button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 400px", gap: "30px" }}>
            {/* Cart Items */}
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {cart.map((item) => (
                <div
                  key={item._id}
                  style={{
                    background: "white",
                    borderRadius: "16px",
                    padding: "25px",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                    transition: "all 0.3s ease",
                    border: "1px solid transparent"
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.boxShadow = "0 6px 25px rgba(0,0,0,0.12)";
                    e.target.style.borderColor = "rgba(76, 175, 80, 0.2)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)";
                    e.target.style.borderColor = "transparent";
                  }}
                >
                  <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
                    <img
                      src={item.image || "https://via.placeholder.com/120x120?text=Product"}
                      alt={item.name}
                      style={{
                        width: "120px",
                        height: "120px",
                        objectFit: "cover",
                        borderRadius: "12px",
                        border: "2px solid #f0f0f0"
                      }}
                    />

                    <div style={{ flex: "1" }}>
                      <h3 style={{
                        margin: "0 0 8px 0",
                        fontSize: "1.4rem",
                        fontWeight: "600",
                        color: "#2c3e50"
                      }}>
                        {item.name}
                      </h3>
                      <p style={{
                        color: "#666",
                        margin: "0 0 12px 0",
                        fontSize: "14px",
                        lineHeight: "1.4"
                      }}>
                        {item.description || "Premium Ayurvedic wellness product"}
                      </p>
                      <div style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        marginBottom: "15px"
                      }}>
                        <span style={{
                          background: "rgba(76, 175, 80, 0.1)",
                          color: "#4caf50",
                          padding: "4px 10px",
                          borderRadius: "12px",
                          fontSize: "12px",
                          fontWeight: "600"
                        }}>
                          {item.category}
                        </span>
                      </div>

                      <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center"
                      }}>
                        <div style={{
                          fontSize: "1.3rem",
                          fontWeight: "700",
                          color: "#2e7d32"
                        }}>
                          LKR {item.price}
                        </div>

                        <div style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "15px"
                        }}>
                          <div style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            background: "#f8f9fa",
                            padding: "8px 12px",
                            borderRadius: "8px",
                            border: "1px solid #e0e0e0"
                          }}>
                            <button
                              onClick={() => updateQuantity(item._id, item.qty - 1)}
                              disabled={item.qty <= 1}
                              style={{
                                background: item.qty <= 1 ? "#ccc" : "#4caf50",
                                color: "white",
                                border: "none",
                                width: "30px",
                                height: "30px",
                                borderRadius: "6px",
                                cursor: item.qty <= 1 ? "not-allowed" : "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                transition: "all 0.2s ease"
                              }}
                            >
                              <FaMinus size={12} />
                            </button>

                            <span style={{
                              fontSize: "16px",
                              fontWeight: "600",
                              minWidth: "30px",
                              textAlign: "center"
                            }}>
                              {item.qty}
                            </span>

                            <button
                              onClick={() => updateQuantity(item._id, item.qty + 1)}
                              style={{
                                background: "#4caf50",
                                color: "white",
                                border: "none",
                                width: "30px",
                                height: "30px",
                                borderRadius: "6px",
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                transition: "all 0.2s ease"
                              }}
                              onMouseEnter={(e) => e.target.style.background = "#45a049"}
                              onMouseLeave={(e) => e.target.style.background = "#4caf50"}
                            >
                              <FaPlus size={12} />
                            </button>
                          </div>

                          <button
                            onClick={() => confirmRemoveItem(item._id)}
                            style={{
                              background: "rgba(244, 67, 54, 0.1)",
                              color: "#f44336",
                              border: "1px solid rgba(244, 67, 54, 0.2)",
                              width: "40px",
                              height: "40px",
                              borderRadius: "8px",
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              transition: "all 0.3s ease"
                            }}
                            onMouseEnter={(e) => {
                              e.target.style.background = "#f44336";
                              e.target.style.color = "white";
                            }}
                            onMouseLeave={(e) => {
                              e.target.style.background = "rgba(244, 67, 54, 0.1)";
                              e.target.style.color = "#f44336";
                            }}
                          >
                            <FaTrash size={16} />
                          </button>
                        </div>
                      </div>

                      <div style={{
                        marginTop: "12px",
                        fontSize: "18px",
                        fontWeight: "700",
                        color: "#2c3e50",
                        textAlign: "right"
                      }}>
                        Subtotal: LKR {item.price * item.qty}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div style={{
              background: "white",
              borderRadius: "16px",
              padding: "30px",
              boxShadow: "0 6px 25px rgba(0,0,0,0.08)",
              height: "fit-content",
              position: "sticky",
              top: "20px"
            }}>
              <h3 style={{
                margin: "0 0 25px 0",
                fontSize: "1.5rem",
                fontWeight: "600",
                color: "#2c3e50",
                borderBottom: "2px solid #f0f0f0",
                paddingBottom: "15px"
              }}>
                Order Summary
              </h3>

              <div style={{ marginBottom: "20px" }}>
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "12px",
                  fontSize: "16px"
                }}>
                  <span>Subtotal ({itemCount} items)</span>
                  <span>LKR {total}</span>
                </div>
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "12px",
                  fontSize: "16px",
                  color: "#4caf50"
                }}>
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "20px",
                  fontSize: "16px"
                }}>
                  <span>Tax</span>
                  <span>LKR {Math.round(total * 0.1)}</span>
                </div>
                <hr style={{ border: "none", borderTop: "2px solid #f0f0f0", margin: "20px 0" }} />
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "20px",
                  fontWeight: "700",
                  color: "#2c3e50"
                }}>
                  <span>Total</span>
                  <span style={{ color: "#2e7d32" }}>LKR {total + Math.round(total * 0.1)}</span>
                </div>
              </div>

              <button
                onClick={handlePayment}
                style={{
                  width: "100%",
                  background: "linear-gradient(135deg, #4caf50 0%, #45a049 100%)",
                  color: "white",
                  border: "none",
                  padding: "18px 0",
                  borderRadius: "12px",
                  fontSize: "18px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  boxShadow: "0 6px 20px rgba(76, 175, 80, 0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "12px",
                  marginBottom: "15px"
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow = "0 8px 25px rgba(76, 175, 80, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow = "0 6px 20px rgba(76, 175, 80, 0.3)";
                }}
              >
                <FaCreditCard size={20} />
                Proceed to Payment
              </button>

              <div style={{
                textAlign: "center",
                fontSize: "14px",
                color: "#666",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px"
              }}>
                <FaHeart style={{ color: "#f44336" }} />
                Secure & Natural Wellness Products
              </div>
            </div>
          </div>
        )}

        {/* Remove Confirmation Modal */}
        {showRemoveModal && (
          <div style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000
          }}>
            <div style={{
              background: "white",
              borderRadius: "16px",
              padding: "30px",
              maxWidth: "400px",
              width: "90%",
              textAlign: "center",
              boxShadow: "0 10px 40px rgba(0,0,0,0.2)"
            }}>
              <FaTrash size={50} style={{ color: "#f44336", marginBottom: "20px" }} />
              <h3 style={{ marginBottom: "15px", color: "#2c3e50" }}>
                Remove Item?
              </h3>
              <p style={{ marginBottom: "25px", color: "#666" }}>
                Are you sure you want to remove "{itemToRemove?.name}" from your cart?
              </p>
              <div style={{ display: "flex", gap: "15px", justifyContent: "center" }}>
                <button
                  onClick={() => setShowRemoveModal(false)}
                  style={{
                    background: "#f0f0f0",
                    color: "#666",
                    border: "none",
                    padding: "12px 25px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "600"
                  }}
                >
                  Cancel
                </button>
                <button
                  onClick={removeItem}
                  style={{
                    background: "#f44336",
                    color: "white",
                    border: "none",
                    padding: "12px 25px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "600"
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
