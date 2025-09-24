import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
    if (storedUser) {
      // Use user._id if that's what your user object actually has
      const cartKey = `cart_${storedUser._id || storedUser.id}`;
      setCart(JSON.parse(localStorage.getItem(cartKey)) || []);
    }
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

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

  if (!user)
    return (
      <div style={{ textAlign: "center", marginTop: 40 }}>
        Please login to view your cart.
      </div>
    );

  return (
    <div style={{ maxWidth: 800, margin: "40px auto", padding: 24 }}>
      <h2 style={{ textAlign: "center", marginBottom: 24 }}>Your Cart</h2>
      {cart.length === 0 ? (
        <div style={{ textAlign: "center", color: "#888" }}>
          No items in cart.
        </div>
      ) : (
        <>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f5f5f5" }}>
                <th style={{ padding: 10 }}>Image</th>
                <th style={{ padding: 10 }}>Name</th>
                <th style={{ padding: 10 }}>Price</th>
                <th style={{ padding: 10 }}>Quantity</th>
                <th style={{ padding: 10 }}>Total</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item._id} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: 10 }}>
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: 60, borderRadius: 6 }}
                    />
                  </td>
                  <td style={{ padding: 10 }}>{item.name}</td>
                  <td style={{ padding: 10 }}>LKR {item.price}</td>
                  <td style={{ padding: 10 }}>{item.qty}</td>
                  <td style={{ padding: 10 }}>LKR {item.price * item.qty}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div
            style={{
              textAlign: "right",
              marginTop: 24,
              fontWeight: 600,
              fontSize: 18,
            }}
          >
            Total: LKR {total}
          </div>
          <div style={{ textAlign: "right", marginTop: 16 }}>
            <button
              onClick={handlePayment}
              style={{
                background: "#388e3c",
                color: "#fff",
                padding: "10px 24px",
                border: "none",
                borderRadius: 8,
                fontWeight: 600,
                fontSize: 16,
                cursor: "pointer",
              }}
            >
              Proceed to Payment
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
