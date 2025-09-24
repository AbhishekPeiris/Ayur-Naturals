import React from "react";
import { Link } from "react-router-dom";
import {
  FaLeaf,
  FaShoppingCart,
  FaUser,
  FaSignOutAlt,
  FaSignInAlt,
  FaUserPlus,
  FaStore,
} from "react-icons/fa";

const Navbar = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "8px 12px",
    borderRadius: "6px",
    transition: "all 0.3s ease",
    fontSize: "14px",
    fontWeight: "500",
  };

  const linkHoverStyle = {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    transform: "translateY(-1px)",
  };

  return (
    <nav
      style={{
        background: "linear-gradient(135deg, #4caf50 0%, #45a049 100%)",
        padding: "12px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "white",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <Link
        to="/"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          textDecoration: "none",
          color: "white",
        }}
      >
        <FaLeaf size={24} />
        <h2
          style={{
            margin: 0,
            fontSize: "24px",
            fontWeight: "700",
            letterSpacing: "-0.5px",
          }}
        >
          Ayur Naturals
        </h2>
      </Link>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "4px",
        }}
      >
        <Link
          to="/catalog"
          style={linkStyle}
          onMouseEnter={(e) => {
            Object.assign(e.target.style, linkHoverStyle);
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = "transparent";
            e.target.style.transform = "translateY(0)";
          }}
        >
          <FaStore size={16} />
          Catalog
        </Link>

        {user && (
          <Link
            to="/cart"
            style={linkStyle}
            onMouseEnter={(e) => {
              Object.assign(e.target.style, linkHoverStyle);
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "transparent";
              e.target.style.transform = "translateY(0)";
            }}
          >
            <FaShoppingCart size={16} />
            Cart
          </Link>
        )}

        {user ? (
          <>
            <Link
              to="/profile"
              style={linkStyle}
              onMouseEnter={(e) => {
                Object.assign(e.target.style, linkHoverStyle);
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "transparent";
                e.target.style.transform = "translateY(0)";
              }}
            >
              <FaUser size={16} />
              Profile
            </Link>
            <button
              onClick={handleLogout}
              style={{
                background: "rgba(255, 255, 255, 0.9)",
                color: "#4caf50",
                border: "none",
                padding: "8px 16px",
                borderRadius: "6px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "14px",
                fontWeight: "600",
                marginLeft: "8px",
                transition: "all 0.3s ease",
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "white";
                e.target.style.transform = "translateY(-1px)";
                e.target.style.boxShadow = "0 4px 8px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "rgba(255, 255, 255, 0.9)";
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)";
              }}
            >
              <FaSignOutAlt size={14} />
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              style={linkStyle}
              onMouseEnter={(e) => {
                Object.assign(e.target.style, linkHoverStyle);
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "transparent";
                e.target.style.transform = "translateY(0)";
              }}
            >
              <FaSignInAlt size={16} />
              Login
            </Link>
            <Link
              to="/signup"
              style={{
                ...linkStyle,
                background: "rgba(255, 255, 255, 0.1)",
                border: "1px solid rgba(255, 255, 255, 0.3)",
                marginLeft: "8px",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "rgba(255, 255, 255, 0.2)";
                e.target.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "rgba(255, 255, 255, 0.1)";
                e.target.style.transform = "translateY(0)";
              }}
            >
              <FaUserPlus size={16} />
              Signup
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
