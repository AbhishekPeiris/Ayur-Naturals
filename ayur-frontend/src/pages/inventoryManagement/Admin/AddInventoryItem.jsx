import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  FaPlus,
  FaArrowLeft,
  FaLeaf,
  FaUpload,
  FaCheckCircle,
  FaSpinner,
  FaDollarSign,
  FaBoxes,
  FaImage,
  FaEye,
  FaEyeSlash,
  FaSave,
  FaExclamationTriangle,
} from "react-icons/fa";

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
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({
      ...f,
      [name]: type === "checkbox" ? checked : value,
    }));
    setError("");
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/upload`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setForm((f) => ({ ...f, image: response.data.url }));
      setImagePreview(URL.createObjectURL(file));
    } catch (err) {
      setError("Failed to upload image");
    }
    setUploading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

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
    setLoading(false);
  };

  const categories = [
    "Herbs & Spices",
    "Essential Oils",
    "Supplements",
    "Skincare",
    "Wellness Products",
    "Traditional Medicine",
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f8f9fa 0%, #e8f5e8 100%)",
        padding: "20px",
      }}
    >
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "30px",
            gap: "15px",
          }}
        >
          <button
            onClick={() => navigate("/admin/inventory")}
            style={{
              background: "white",
              border: "2px solid #4caf50",
              color: "#4caf50",
              padding: "12px",
              borderRadius: "50%",
              cursor: "pointer",
              transition: "all 0.3s ease",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "#4caf50";
              e.target.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "white";
              e.target.style.color = "#4caf50";
            }}
          >
            <FaArrowLeft size={18} />
          </button>
          <div>
            <h1
              style={{
                margin: "0",
                fontSize: "2.5rem",
                fontWeight: "700",
                color: "#2c3e50",
                display: "flex",
                alignItems: "center",
                gap: "15px",
              }}
            >
              <FaPlus style={{ color: "#4caf50" }} />
              Add New Product
            </h1>
            <p style={{ margin: "5px 0 0 0", color: "#666", fontSize: "16px" }}>
              Create a new Ayurvedic product for your inventory
            </p>
          </div>
        </div>

        {/* Form */}
        <div
          style={{
            background: "white",
            borderRadius: "20px",
            padding: "40px",
            boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
          }}
        >
          <form onSubmit={handleSubmit}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "25px",
                marginBottom: "25px",
              }}
            >
              {/* Product Name */}
              <div style={{ gridColumn: "1 / -1" }}>
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontWeight: "600",
                    fontSize: "16px",
                    color: "#2c3e50",
                    marginBottom: "8px",
                  }}
                >
                  <FaLeaf style={{ color: "#4caf50" }} />
                  Product Name *
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter product name..."
                  style={{
                    width: "100%",
                    padding: "15px 20px",
                    borderRadius: "12px",
                    border: "2px solid #e0e0e0",
                    fontSize: "16px",
                    outline: "none",
                    transition: "all 0.3s ease",
                    fontFamily: "inherit",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#4caf50";
                    e.target.style.boxShadow =
                      "0 0 0 3px rgba(76, 175, 80, 0.1)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#e0e0e0";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>

              {/* Price */}
              <div>
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontWeight: "600",
                    fontSize: "16px",
                    color: "#2c3e50",
                    marginBottom: "8px",
                  }}
                >
                  <FaDollarSign style={{ color: "#4caf50" }} />
                  Price (LKR) *
                </label>
                <input
                  name="price"
                  type="number"
                  value={form.price}
                  onChange={handleChange}
                  required
                  min={0}
                  step="0.01"
                  placeholder="0.00"
                  style={{
                    width: "100%",
                    padding: "15px 20px",
                    borderRadius: "12px",
                    border: "2px solid #e0e0e0",
                    fontSize: "16px",
                    outline: "none",
                    transition: "all 0.3s ease",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#4caf50";
                    e.target.style.boxShadow =
                      "0 0 0 3px rgba(76, 175, 80, 0.1)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#e0e0e0";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>

              {/* Stock */}
              <div>
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontWeight: "600",
                    fontSize: "16px",
                    color: "#2c3e50",
                    marginBottom: "8px",
                  }}
                >
                  <FaBoxes style={{ color: "#4caf50" }} />
                  Stock Quantity *
                </label>
                <input
                  name="stock"
                  type="number"
                  value={form.stock}
                  onChange={handleChange}
                  required
                  min={0}
                  placeholder="0"
                  style={{
                    width: "100%",
                    padding: "15px 20px",
                    borderRadius: "12px",
                    border: "2px solid #e0e0e0",
                    fontSize: "16px",
                    outline: "none",
                    transition: "all 0.3s ease",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#4caf50";
                    e.target.style.boxShadow =
                      "0 0 0 3px rgba(76, 175, 80, 0.1)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#e0e0e0";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>

              {/* Category */}
              <div>
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontWeight: "600",
                    fontSize: "16px",
                    color: "#2c3e50",
                    marginBottom: "8px",
                  }}
                >
                  <FaLeaf style={{ color: "#4caf50" }} />
                  Category *
                </label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                  style={{
                    width: "100%",
                    padding: "15px 20px",
                    borderRadius: "12px",
                    border: "2px solid #e0e0e0",
                    fontSize: "16px",
                    outline: "none",
                    transition: "all 0.3s ease",
                    cursor: "pointer",
                    background: "white",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#4caf50";
                    e.target.style.boxShadow =
                      "0 0 0 3px rgba(76, 175, 80, 0.1)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#e0e0e0";
                    e.target.style.boxShadow = "none";
                  }}
                >
                  <option value="">Select Category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Visibility Toggle */}
              <div>
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontWeight: "600",
                    fontSize: "16px",
                    color: "#2c3e50",
                    marginBottom: "15px",
                  }}
                >
                  {form.visible ? (
                    <FaEye style={{ color: "#4caf50" }} />
                  ) : (
                    <FaEyeSlash style={{ color: "#f44336" }} />
                  )}
                  Product Visibility
                </label>
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    cursor: "pointer",
                    padding: "15px 20px",
                    borderRadius: "12px",
                    border: "2px solid #e0e0e0",
                    transition: "all 0.3s ease",
                    background: form.visible
                      ? "rgba(76, 175, 80, 0.05)"
                      : "rgba(244, 67, 54, 0.05)",
                  }}
                >
                  <input
                    type="checkbox"
                    name="visible"
                    checked={form.visible}
                    onChange={handleChange}
                    style={{
                      transform: "scale(1.5)",
                      accentColor: "#4caf50",
                    }}
                  />
                  <span style={{ fontSize: "16px", fontWeight: "500" }}>
                    {form.visible
                      ? "Visible to customers"
                      : "Hidden from customers"}
                  </span>
                </label>
              </div>

              {/* Description */}
              <div style={{ gridColumn: "1 / -1" }}>
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontWeight: "600",
                    fontSize: "16px",
                    color: "#2c3e50",
                    marginBottom: "8px",
                  }}
                >
                  <FaLeaf style={{ color: "#4caf50" }} />
                  Product Description
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe the Ayurvedic benefits and properties..."
                  rows={4}
                  style={{
                    width: "100%",
                    padding: "15px 20px",
                    borderRadius: "12px",
                    border: "2px solid #e0e0e0",
                    fontSize: "16px",
                    outline: "none",
                    transition: "all 0.3s ease",
                    resize: "vertical",
                    fontFamily: "inherit",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#4caf50";
                    e.target.style.boxShadow =
                      "0 0 0 3px rgba(76, 175, 80, 0.1)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#e0e0e0";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>

              {/* Image Upload */}
              <div style={{ gridColumn: "1 / -1" }}>
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontWeight: "600",
                    fontSize: "16px",
                    color: "#2c3e50",
                    marginBottom: "15px",
                  }}
                >
                  <FaImage style={{ color: "#4caf50" }} />
                  Product Image
                </label>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      imagePreview || form.image ? "1fr 200px" : "1fr",
                    gap: "20px",
                  }}
                >
                  <div>
                    {/* URL Input */}
                    <input
                      name="image"
                      value={form.image}
                      onChange={handleChange}
                      placeholder="Enter image URL or upload file below..."
                      style={{
                        width: "100%",
                        padding: "15px 20px",
                        borderRadius: "12px",
                        border: "2px solid #e0e0e0",
                        fontSize: "16px",
                        outline: "none",
                        transition: "all 0.3s ease",
                        marginBottom: "15px",
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "#4caf50";
                        e.target.style.boxShadow =
                          "0 0 0 3px rgba(76, 175, 80, 0.1)";
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "#e0e0e0";
                        e.target.style.boxShadow = "none";
                      }}
                    />

                    {/* File Upload */}
                    <div
                      style={{
                        border: "2px dashed #4caf50",
                        borderRadius: "12px",
                        padding: "25px",
                        textAlign: "center",
                        background: "rgba(76, 175, 80, 0.02)",
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                      }}
                    >
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        style={{ display: "none" }}
                        id="fileUpload"
                      />
                      <label htmlFor="fileUpload" style={{ cursor: "pointer" }}>
                        {uploading ? (
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: "10px",
                            }}
                          >
                            <FaSpinner
                              size={24}
                              style={{
                                color: "#4caf50",
                                animation: "spin 1s linear infinite",
                              }}
                            />
                            <span
                              style={{ color: "#4caf50", fontWeight: "600" }}
                            >
                              Uploading...
                            </span>
                          </div>
                        ) : (
                          <div>
                            <FaUpload
                              size={32}
                              style={{ color: "#4caf50", marginBottom: "10px" }}
                            />
                            <div
                              style={{
                                color: "#4caf50",
                                fontWeight: "600",
                                marginBottom: "5px",
                              }}
                            >
                              Click to upload image
                            </div>
                            <div style={{ color: "#666", fontSize: "14px" }}>
                              JPG, PNG files accepted (Max 5MB)
                            </div>
                          </div>
                        )}
                      </label>
                    </div>
                  </div>

                  {/* Image Preview */}
                  {(imagePreview || form.image) && (
                    <div>
                      <div
                        style={{
                          fontSize: "14px",
                          fontWeight: "600",
                          marginBottom: "8px",
                          color: "#666",
                        }}
                      >
                        Preview:
                      </div>
                      <img
                        src={imagePreview || form.image}
                        alt="Preview"
                        style={{
                          width: "100%",
                          height: "150px",
                          objectFit: "cover",
                          borderRadius: "12px",
                          border: "2px solid #e0e0e0",
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div
                style={{
                  background: "rgba(244, 67, 54, 0.1)",
                  color: "#f44336",
                  padding: "15px 20px",
                  borderRadius: "12px",
                  marginBottom: "25px",
                  border: "1px solid rgba(244, 67, 54, 0.3)",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <FaExclamationTriangle />
                {error}
              </div>
            )}

            {/* Submit Button */}
            <div
              style={{
                display: "flex",
                gap: "15px",
                justifyContent: "flex-end",
                paddingTop: "25px",
                borderTop: "2px solid #f0f0f0",
              }}
            >
              <button
                type="button"
                onClick={() => navigate("/admin/inventory")}
                style={{
                  background: "#f0f0f0",
                  color: "#666",
                  border: "none",
                  padding: "15px 30px",
                  borderRadius: "12px",
                  fontSize: "16px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "#e0e0e0";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "#f0f0f0";
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading || uploading}
                style={{
                  background: loading
                    ? "#ccc"
                    : "linear-gradient(135deg, #4caf50 0%, #45a049 100%)",
                  color: "white",
                  border: "none",
                  padding: "15px 40px",
                  borderRadius: "12px",
                  fontSize: "16px",
                  fontWeight: "600",
                  cursor: loading ? "not-allowed" : "pointer",
                  transition: "all 0.3s ease",
                  boxShadow: "0 6px 20px rgba(76, 175, 80, 0.3)",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
                onMouseEnter={(e) => {
                  if (!loading) {
                    e.target.style.transform = "translateY(-2px)";
                    e.target.style.boxShadow =
                      "0 8px 25px rgba(76, 175, 80, 0.4)";
                  }
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow =
                    "0 6px 20px rgba(76, 175, 80, 0.3)";
                }}
              >
                {loading ? (
                  <>
                    <FaSpinner
                      style={{ animation: "spin 1s linear infinite" }}
                    />
                    Creating Product...
                  </>
                ) : (
                  <>
                    <FaSave />
                    Create Product
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* CSS Animations */}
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

export default AddInventoryItem;
