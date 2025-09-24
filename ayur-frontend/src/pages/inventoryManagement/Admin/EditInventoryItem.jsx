import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const EditInventoryItem = () => {
  const { id } = useParams();
  const [form, setForm] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/inventory/${id}`)
      .then((res) => setForm(res.data))
      .catch(() => setError("Failed to fetch product"));
  }, [id]);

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
      await axios.put(`${import.meta.env.VITE_API_URL}/api/inventory/${id}`, {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      });
      navigate("/admin/inventory");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to update product");
    }
  };

  if (!form) return <div>Loading...</div>;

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
      <h2 style={{ textAlign: "center", color: "#1976d2", marginBottom: 24 }}>
        Edit Product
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
            background: "#1976d2",
            color: "#fff",
            padding: "10px 0",
            border: "none",
            borderRadius: 8,
            fontWeight: 600,
            width: "100%",
            fontSize: 16,
            boxShadow: "0 2px 8px rgba(25,118,210,0.08)",
            transition: "background 0.2s",
            cursor: "pointer",
          }}
          onMouseOver={(e) => (e.currentTarget.style.background = "#1251a0")}
          onMouseOut={(e) => (e.currentTarget.style.background = "#1976d2")}
        >
          Update Product
        </button>
      </form>
    </div>
  );
};

export default EditInventoryItem;
