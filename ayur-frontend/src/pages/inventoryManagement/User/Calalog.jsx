import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaShoppingCart,
  FaLeaf,
  FaStar,
  FaFilter,
  FaSearch,
} from "react-icons/fa";
import IMG1 from "../../../assets/ayurvedic-massage.jpg";
import IMG2 from "../../../assets/herbs-spices.jpg";
import IMG3 from "../../../assets/natural-products.jpg";
import IMG4 from "../../../assets/ayurvedic-ingredients.jpg";
import IMG5 from "../../../assets/wellness-setup.jpg";
import IMG6 from "../../../assets/natural-remedies.jpg";

const placeholderImg = "https://via.placeholder.com/250x150?text=No+Image";

// Your 6 asset images - replace these paths with your actual image paths
const heroImages = [IMG1, IMG2, IMG3, IMG4, IMG5, IMG6];

const Calalog = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentHeroImage, setCurrentHeroImage] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/inventory`)
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Rotate hero images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const addToCart = (product) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("Please login to add items to cart.");
      return;
    }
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

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Get unique categories
  const categories = [...new Set(products.map((p) => p.category))];

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "50vh",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <div
          style={{
            width: "50px",
            height: "50px",
            border: "4px solid #f3f3f3",
            borderTop: "4px solid #4caf50",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
          }}
        ></div>
        <p style={{ color: "#4caf50", fontSize: "18px" }}>
          Loading natural products...
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f8f9fa 0%, #e8f5e8 100%)",
      }}
    >
      {/* Hero Section with rotating images */}
      <div
        style={{
          position: "relative",
          height: "400px",
          background: `linear-gradient(rgba(76, 175, 80, 0.7), rgba(69, 160, 73, 0.8)), url(${heroImages[currentHeroImage]})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          textAlign: "center",
          marginBottom: "40px",
        }}
      >
        <div style={{ maxWidth: "800px", padding: "0 20px" }}>
          <h1
            style={{
              fontSize: "3.5rem",
              fontWeight: "700",
              marginBottom: "20px",
              textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "15px",
            }}
          >
            <FaLeaf size={50} />
            Ayurvedic Wellness Collection
          </h1>
          <p
            style={{
              fontSize: "1.3rem",
              fontWeight: "300",
              textShadow: "1px 1px 2px rgba(0,0,0,0.3)",
              lineHeight: "1.6",
            }}
          >
            Discover nature's healing power with our authentic Ayurvedic
            products
          </p>
        </div>

        {/* Image indicators */}
        <div
          style={{
            position: "absolute",
            bottom: "20px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: "8px",
          }}
        >
          {heroImages.map((_, index) => (
            <div
              key={index}
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background:
                  index === currentHeroImage
                    ? "white"
                    : "rgba(255,255,255,0.5)",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              onClick={() => setCurrentHeroImage(index)}
            />
          ))}
        </div>
      </div>

      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 20px" }}>
        {/* Search and Filter Section */}
        <div
          style={{
            background: "white",
            borderRadius: "16px",
            padding: "30px",
            marginBottom: "40px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              flex: "1",
              minWidth: "300px",
            }}
          >
            <FaSearch style={{ color: "#4caf50", fontSize: "20px" }} />
            <input
              type="text"
              placeholder="Search for natural products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                flex: "1",
                padding: "12px 16px",
                border: "2px solid #e0e0e0",
                borderRadius: "8px",
                fontSize: "16px",
                outline: "none",
                transition: "border-color 0.3s ease",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#4caf50")}
              onBlur={(e) => (e.target.style.borderColor = "#e0e0e0")}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <FaFilter style={{ color: "#4caf50", fontSize: "18px" }} />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={{
                padding: "12px 16px",
                border: "2px solid #e0e0e0",
                borderRadius: "8px",
                fontSize: "16px",
                outline: "none",
                minWidth: "150px",
                cursor: "pointer",
              }}
            >
              <option value="all">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "30px",
            marginBottom: "60px",
          }}
        >
          {filteredProducts.map((product) => (
            <div
              key={product._id}
              style={{
                background: "white",
                borderRadius: "20px",
                boxShadow: "0 6px 25px rgba(0,0,0,0.08)",
                overflow: "hidden",
                transition: "all 0.3s ease",
                cursor: "pointer",
                position: "relative",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow =
                  "0 12px 35px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 6px 25px rgba(0,0,0,0.08)";
              }}
            >
              {/* Product Image */}
              <div style={{ position: "relative", overflow: "hidden" }}>
                <img
                  src={product.image || placeholderImg}
                  alt={product.name}
                  style={{
                    width: "100%",
                    height: "220px",
                    objectFit: "cover",
                    transition: "transform 0.3s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.target.style.transform = "scale(1.05)")
                  }
                  onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
                />
                <div
                  style={{
                    position: "absolute",
                    top: "15px",
                    right: "15px",
                    background: "rgba(76, 175, 80, 0.9)",
                    color: "white",
                    padding: "6px 12px",
                    borderRadius: "20px",
                    fontSize: "14px",
                    fontWeight: "600",
                  }}
                >
                  {product.category}
                </div>
              </div>

              {/* Product Content */}
              <div style={{ padding: "25px" }}>
                <h3
                  style={{
                    margin: "0 0 12px 0",
                    color: "#2c3e50",
                    fontSize: "1.4rem",
                    fontWeight: "600",
                    lineHeight: "1.3",
                  }}
                >
                  {product.name}
                </h3>

                <p
                  style={{
                    color: "#666",
                    fontSize: "15px",
                    lineHeight: "1.5",
                    marginBottom: "16px",
                    minHeight: "45px",
                  }}
                >
                  {product.description || (
                    <span style={{ color: "#bbb", fontStyle: "italic" }}>
                      Premium Ayurvedic product
                    </span>
                  )}
                </p>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "16px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "1.3rem",
                      fontWeight: "700",
                      color: "#2e7d32",
                    }}
                  >
                    LKR {product.price}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                    }}
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FaStar
                        key={star}
                        style={{ color: "#ffc107", fontSize: "14px" }}
                      />
                    ))}
                    <span
                      style={{
                        color: "#666",
                        fontSize: "14px",
                        marginLeft: "5px",
                      }}
                    >
                      (4.8)
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "20px",
                  }}
                >
                  <div style={{ fontSize: "14px" }}>
                    <b>Stock:</b>{" "}
                    {product.stock > 0 ? (
                      <span style={{ color: "#4caf50", fontWeight: "600" }}>
                        {product.stock} available
                      </span>
                    ) : (
                      <span style={{ color: "#f44336", fontWeight: "600" }}>
                        Out of Stock
                      </span>
                    )}
                  </div>
                </div>

                <button
                  style={{
                    width: "100%",
                    background:
                      product.stock > 0
                        ? "linear-gradient(135deg, #4caf50 0%, #45a049 100%)"
                        : "#ccc",
                    color: "white",
                    border: "none",
                    borderRadius: "12px",
                    padding: "14px 0",
                    fontWeight: "600",
                    fontSize: "16px",
                    cursor: product.stock > 0 ? "pointer" : "not-allowed",
                    transition: "all 0.3s ease",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                  }}
                  disabled={product.stock === 0}
                  onClick={() => addToCart(product)}
                  onMouseEnter={(e) => {
                    if (product.stock > 0) {
                      e.target.style.transform = "translateY(-2px)";
                      e.target.style.boxShadow =
                        "0 6px 20px rgba(76, 175, 80, 0.3)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = "translateY(0)";
                    e.target.style.boxShadow = "none";
                  }}
                >
                  <FaShoppingCart size={16} />
                  {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "60px 20px",
              background: "white",
              borderRadius: "20px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            }}
          >
            <FaLeaf
              size={60}
              style={{ color: "#4caf50", marginBottom: "20px" }}
            />
            <h3
              style={{
                color: "#666",
                fontSize: "1.5rem",
                marginBottom: "10px",
              }}
            >
              No products found
            </h3>
            <p style={{ color: "#999" }}>
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </div>

      {/* Add CSS animation for loading spinner */}
      <style jsx>{`
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
};

export default Calalog;
