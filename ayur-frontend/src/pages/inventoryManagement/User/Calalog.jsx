import React, { useEffect, useState } from "react";
import axios from "axios";

const placeholderImg = "https://via.placeholder.com/250x150?text=No+Image";

const Calalog = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/inventory`)
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const addToCart = (product) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("Please login to add items to cart.");
      return;
    }
    // Use user.id instead of user._id to match Cart component
    const cartKey = `cart_${user.id}`;
    const cart = JSON.parse(localStorage.getItem(cartKey)) || [];
    const existing = cart.find((item) => item._id === product._id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    localStorage.setItem(cartKey, JSON.stringify(cart));
    alert("Added to cart!");
  };

  if (loading)
    return <div style={{ textAlign: "center", marginTop: 40 }}>Loading...</div>;

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 16px" }}>
      <h1
        style={{
          textAlign: "center",
          marginBottom: 32,
          color: "#388e3c",
          fontSize: "2.5rem",
        }}
      >
        Product Catalog
      </h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "28px",
        }}
      >
        {products.map((product) => (
          <div
            key={product._id}
            style={{
              background: "#fff",
              borderRadius: "12px",
              boxShadow: "0 2px 12px rgba(60,60,60,0.08)",
              padding: "18px",
              display: "flex",
              flexDirection: "column",
              transition: "transform 0.15s, box-shadow 0.15s, background 0.15s",
              cursor: "pointer",
              minHeight: 420,
              position: "relative",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-4px) scale(1.02)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.transform = "none")}
          >
            <img
              src={product.image || placeholderImg}
              alt={product.name}
              style={{
                width: "100%",
                height: "170px",
                objectFit: "cover",
                borderRadius: "8px",
                marginBottom: 16,
                background: "#f5f5f5",
              }}
            />
            <h3
              style={{
                margin: "0 0 8px 0",
                color: "#222",
                fontSize: "1.25rem",
              }}
            >
              {product.name}
            </h3>
            <p
              style={{
                color: "#666",
                fontSize: 15,
                marginBottom: 8,
                minHeight: 40,
              }}
            >
              {product.description || (
                <span style={{ color: "#bbb" }}>No description</span>
              )}
            </p>
            <div style={{ fontSize: 14, marginBottom: 6 }}>
              <b>Category:</b>{" "}
              <span style={{ color: "#388e3c" }}>{product.category}</span>
            </div>
            <div style={{ fontSize: 16, fontWeight: 500, marginBottom: 10 }}>
              <b>Price:</b>{" "}
              <span style={{ color: "#1b5e20" }}>LKR {product.price}</span>
            </div>
            <div style={{ marginBottom: 14 }}>
              <b>Status:</b>{" "}
              {product.stock > 0 ? (
                <span style={{ color: "#388e3c", fontWeight: 500 }}>
                  In Stock ({product.stock})
                </span>
              ) : (
                <span style={{ color: "#d32f2f", fontWeight: 500 }}>
                  Out of Stock
                </span>
              )}
            </div>
            <button
              style={{
                marginTop: "auto",
                background: "#4caf50",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                padding: "10px 0",
                fontWeight: 600,
                fontSize: 15,
                cursor: product.stock > 0 ? "pointer" : "not-allowed",
                opacity: product.stock > 0 ? 1 : 0.6,
                transition: "background 0.2s",
              }}
              disabled={product.stock === 0}
              onClick={() => addToCart(product)}
              title={product.stock > 0 ? "Add to Cart" : "Out of Stock"}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
      {products.length === 0 && (
        <div style={{ textAlign: "center", color: "#888", marginTop: 40 }}>
          No products available.
        </div>
      )}
    </div>
  );
};

export default Calalog;
