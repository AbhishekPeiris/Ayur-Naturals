import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddInventoryItem = () => {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    category: "",
    stock: "",
    visible: true,
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({
      ...f,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/api/inventory`, {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      });
      navigate("/admin/inventory");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to add product");
    }
  };

  return (
    <div
      style={{
        maxWidth: 520,
        margin: "40px auto",
        padding: 32,
        background: "#fff",
        borderRadius: 14,
        boxShadow: "0 4px 24px rgba(60,60,60,0.10)",
      }}
    >
      <h2 style={{ textAlign: "center", color: "#388e3c", marginBottom: 24 }}>
        Add New Product
      </h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 18 }}>
          <label style={{ fontWeight: 500 }}>Name:</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "8px 10px",
              borderRadius: 6,
              border: "1px solid #ccc",
              marginTop: 4,
              outline: "none",
              fontSize: 15,
            }}
          />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label style={{ fontWeight: 500 }}>Description:</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "8px 10px",
              borderRadius: 6,
              border: "1px solid #ccc",
              marginTop: 4,
              minHeight: 60,
              fontSize: 15,
            }}
          />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label style={{ fontWeight: 500 }}>Price:</label>
          <input
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
            required
            min={0}
            style={{
              width: "100%",
              padding: "8px 10px",
              borderRadius: 6,
              border: "1px solid #ccc",
              marginTop: 4,
              fontSize: 15,
            }}
          />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label style={{ fontWeight: 500 }}>Image URL:</label>
          <input
            name="image"
            value={form.image}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "8px 10px",
              borderRadius: 6,
              border: "1px solid #ccc",
              marginTop: 4,
              fontSize: 15,
            }}
          />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label style={{ fontWeight: 500 }}>Category:</label>
          <input
            name="category"
            value={form.category}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "8px 10px",
              borderRadius: 6,
              border: "1px solid #ccc",
              marginTop: 4,
              fontSize: 15,
            }}
          />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label style={{ fontWeight: 500 }}>Stock:</label>
          <input
            name="stock"
            type="number"
            value={form.stock}
            onChange={handleChange}
            required
            min={0}
            style={{
              width: "100%",
              padding: "8px 10px",
              borderRadius: 6,
              border: "1px solid #ccc",
              marginTop: 4,
              fontSize: 15,
            }}
          />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label style={{ fontWeight: 500 }}>
            <input
              type="checkbox"
              name="visible"
              checked={form.visible}
              onChange={handleChange}
              style={{ marginRight: 8 }}
            />
            Visible
          </label>
        </div>
        {error && (
          <div
            style={{
              color: "red",
              margin: "8px 0",
              textAlign: "center",
            }}
          >
            {error}
          </div>
        )}
        <button
          type="submit"
          style={{
            background: "#388e3c",
            color: "#fff",
            padding: "10px 0",
            border: "none",
            borderRadius: 8,
            fontWeight: 600,
            width: "100%",
            fontSize: 16,
            boxShadow: "0 2px 8px rgba(56,142,60,0.08)",
            transition: "background 0.2s",
            cursor: "pointer",
          }}
          onMouseOver={(e) => (e.currentTarget.style.background = "#2e7031")}
          onMouseOut={(e) => (e.currentTarget.style.background = "#388e3c")}
        >
          Add Product
        </button>
      </form>
    </div>
  );
};

export default AddInventoryItem;
