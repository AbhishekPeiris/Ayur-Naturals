import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FaCreditCard,
  FaMoneyBillWave,
  FaUniversity,
  FaShieldAlt,
  FaCheckCircle,
  FaUpload,
  FaArrowLeft,
  FaLeaf,
  FaExclamationTriangle,
  FaSpinner,
  FaLock,
} from "react-icons/fa";

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  let { items = [], amount = 0, type = "product" } = location.state || {};

  if (!items.length) {
    const pending = JSON.parse(localStorage.getItem("pending_payment") || "{}");
    items = pending.items || [];
    amount = pending.amount || 0;
    type = pending.type || "product";
  }

  const [method, setMethod] = useState("COD");
  const [bankProof, setBankProof] = useState("");
  const [bankProofFile, setBankProofFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [bankDetails, setBankDetails] = useState({
    name: "",
    bank: "",
    accNo: "",
    branch: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const user = JSON.parse(localStorage.getItem("user"));

  const handleBankDetailsChange = (e) => {
    const { name, value } = e.target;
    setBankDetails((prev) => ({ ...prev, [name]: value }));
  };

  // Upload file to server and get URL
  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setBankProofFile(file);

    // Create object URL for immediate preview
    setBankProof(URL.createObjectURL(file));

    // Upload file to server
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

      // Store the server URL for database
      setBankProof(response.data.url);
    } catch (err) {
      setMsg("Failed to upload image");
    }
    setUploading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMsg("");
    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/financial`,
        {
          type,
          items,
          amount,
          paymentMethod: method,
          bankProof: method === "Bank" ? bankProof : "",
          bankDetails: method === "Bank" ? bankDetails : undefined,
          userId: user._id || user.id,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      setShowSuccessModal(true);

      // Clear cart after successful payment
      if (user) {
        const cartKey = `cart_${user._id || user.id}`;
        localStorage.removeItem(cartKey);
        localStorage.removeItem("pending_payment");
      }
    } catch (err) {
      setMsg(err.response?.data?.error || "Payment failed");
    }
    setSubmitting(false);
  };

  const handleSuccessClose = () => {
    setShowSuccessModal(false);
    navigate("/catalog");
  };

  if (!user) {
    return (
      <div
        style={{
          minHeight: "60vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(135deg, #f8f9fa 0%, #e8f5e8 100%)",
          padding: "40px 20px",
        }}
      >
        <FaShieldAlt
          size={80}
          style={{ color: "#f44336", marginBottom: "30px" }}
        />
        <h2
          style={{ color: "#2c3e50", marginBottom: "15px", fontSize: "2rem" }}
        >
          Authentication Required
        </h2>
        <p
          style={{
            color: "#666",
            marginBottom: "30px",
            textAlign: "center",
            maxWidth: "400px",
          }}
        >
          Please login to proceed with secure payment processing.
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
          }}
        >
          Login Now
        </button>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div
        style={{
          minHeight: "60vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(135deg, #f8f9fa 0%, #e8f5e8 100%)",
          padding: "40px 20px",
        }}
      >
        <FaExclamationTriangle
          size={80}
          style={{ color: "#ff9800", marginBottom: "30px" }}
        />
        <h2
          style={{ color: "#2c3e50", marginBottom: "15px", fontSize: "2rem" }}
        >
          No Items Found
        </h2>
        <p
          style={{
            color: "#666",
            marginBottom: "30px",
            textAlign: "center",
            maxWidth: "400px",
          }}
        >
          There are no items to process payment for. Please add items to your
          cart first.
        </p>
        <button
          onClick={() => navigate("/catalog")}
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
          }}
        >
          Shop Now
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f8f9fa 0%, #e8f5e8 100%)",
        padding: "20px",
      }}
    >
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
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
            onClick={() => navigate(-1)}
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
              <FaLock style={{ color: "#4caf50" }} />
              Secure Payment
            </h1>
            <p style={{ margin: "5px 0 0 0", color: "#666", fontSize: "16px" }}>
              Complete your wellness journey with secure checkout
            </p>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 400px",
            gap: "30px",
          }}
        >
          {/* Payment Form */}
          <div
            style={{
              background: "white",
              borderRadius: "20px",
              padding: "40px",
              boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
              height: "fit-content",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "30px",
                paddingBottom: "20px",
                borderBottom: "2px solid #f0f0f0",
              }}
            >
              <FaCreditCard size={24} style={{ color: "#4caf50" }} />
              <h2
                style={{
                  margin: "0",
                  fontSize: "1.8rem",
                  fontWeight: "600",
                  color: "#2c3e50",
                }}
              >
                Payment Method
              </h2>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Payment Methods */}
              <div style={{ marginBottom: "30px" }}>
                <div
                  style={{
                    display: "grid",
                    gap: "15px",
                  }}
                >
                  <label
                    style={{
                      display: "flex",
                      alignItems: "center",
                      padding: "20px",
                      border:
                        method === "COD"
                          ? "2px solid #4caf50"
                          : "2px solid #e0e0e0",
                      borderRadius: "12px",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      background:
                        method === "COD" ? "rgba(76, 175, 80, 0.05)" : "white",
                    }}
                  >
                    <input
                      type="radio"
                      name="method"
                      value="COD"
                      checked={method === "COD"}
                      onChange={() => setMethod("COD")}
                      style={{ marginRight: "15px", transform: "scale(1.2)" }}
                    />
                    <FaMoneyBillWave
                      size={24}
                      style={{ color: "#4caf50", marginRight: "15px" }}
                    />
                    <div>
                      <div
                        style={{
                          fontSize: "16px",
                          fontWeight: "600",
                          color: "#2c3e50",
                        }}
                      >
                        Cash on Delivery
                      </div>
                      <div
                        style={{
                          fontSize: "14px",
                          color: "#666",
                          marginTop: "4px",
                        }}
                      >
                        Pay when you receive your wellness products
                      </div>
                    </div>
                  </label>

                  <label
                    style={{
                      display: "flex",
                      alignItems: "center",
                      padding: "20px",
                      border:
                        method === "Bank"
                          ? "2px solid #4caf50"
                          : "2px solid #e0e0e0",
                      borderRadius: "12px",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      background:
                        method === "Bank" ? "rgba(76, 175, 80, 0.05)" : "white",
                    }}
                  >
                    <input
                      type="radio"
                      name="method"
                      value="Bank"
                      checked={method === "Bank"}
                      onChange={() => setMethod("Bank")}
                      style={{ marginRight: "15px", transform: "scale(1.2)" }}
                    />
                    <FaUniversity
                      size={24}
                      style={{ color: "#4caf50", marginRight: "15px" }}
                    />
                    <div>
                      <div
                        style={{
                          fontSize: "16px",
                          fontWeight: "600",
                          color: "#2c3e50",
                        }}
                      >
                        Bank Transfer
                      </div>
                      <div
                        style={{
                          fontSize: "14px",
                          color: "#666",
                          marginTop: "4px",
                        }}
                      >
                        Direct bank deposit with proof upload
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Bank Details Form */}
              {method === "Bank" && (
                <div
                  style={{
                    background:
                      "linear-gradient(135deg, #f8f9fa 0%, #e8f5e8 50%)",
                    padding: "25px",
                    borderRadius: "16px",
                    marginBottom: "25px",
                    border: "1px solid rgba(76, 175, 80, 0.2)",
                  }}
                >
                  <h3
                    style={{
                      margin: "0 0 20px 0",
                      fontSize: "1.2rem",
                      fontWeight: "600",
                      color: "#2c3e50",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <FaUniversity style={{ color: "#4caf50" }} />
                    Bank Account Details
                  </h3>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "15px",
                      marginBottom: "15px",
                    }}
                  >
                    <input
                      type="text"
                      name="name"
                      value={bankDetails.name}
                      onChange={handleBankDetailsChange}
                      placeholder="Account Holder Name"
                      style={{
                        padding: "15px",
                        borderRadius: "10px",
                        border: "2px solid #e0e0e0",
                        fontSize: "16px",
                        outline: "none",
                        transition: "border-color 0.3s ease",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "#4caf50")}
                      onBlur={(e) => (e.target.style.borderColor = "#e0e0e0")}
                      required
                    />
                    <input
                      type="text"
                      name="bank"
                      value={bankDetails.bank}
                      onChange={handleBankDetailsChange}
                      placeholder="Bank Name"
                      style={{
                        padding: "15px",
                        borderRadius: "10px",
                        border: "2px solid #e0e0e0",
                        fontSize: "16px",
                        outline: "none",
                        transition: "border-color 0.3s ease",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "#4caf50")}
                      onBlur={(e) => (e.target.style.borderColor = "#e0e0e0")}
                      required
                    />
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "15px",
                      marginBottom: "20px",
                    }}
                  >
                    <input
                      type="text"
                      name="accNo"
                      value={bankDetails.accNo}
                      onChange={handleBankDetailsChange}
                      placeholder="Account Number"
                      style={{
                        padding: "15px",
                        borderRadius: "10px",
                        border: "2px solid #e0e0e0",
                        fontSize: "16px",
                        outline: "none",
                        transition: "border-color 0.3s ease",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "#4caf50")}
                      onBlur={(e) => (e.target.style.borderColor = "#e0e0e0")}
                      required
                    />
                    <input
                      type="text"
                      name="branch"
                      value={bankDetails.branch}
                      onChange={handleBankDetailsChange}
                      placeholder="Branch"
                      style={{
                        padding: "15px",
                        borderRadius: "10px",
                        border: "2px solid #e0e0e0",
                        fontSize: "16px",
                        outline: "none",
                        transition: "border-color 0.3s ease",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "#4caf50")}
                      onBlur={(e) => (e.target.style.borderColor = "#e0e0e0")}
                      required
                    />
                  </div>

                  {/* File Upload */}
                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "10px",
                        fontSize: "16px",
                        fontWeight: "600",
                        color: "#2c3e50",
                      }}
                    >
                      Upload Deposit Slip
                    </label>
                    <div
                      style={{
                        border: "2px dashed #4caf50",
                        borderRadius: "12px",
                        padding: "20px",
                        textAlign: "center",
                        background: "white",
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                      }}
                    >
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        style={{ display: "none" }}
                        id="fileUpload"
                        required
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
                              size={20}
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
                        ) : bankProof ? (
                          <div>
                            <FaCheckCircle
                              size={30}
                              style={{ color: "#4caf50", marginBottom: "10px" }}
                            />
                            <div
                              style={{
                                color: "#4caf50",
                                fontWeight: "600",
                                marginBottom: "10px",
                              }}
                            >
                              File Uploaded Successfully
                            </div>
                            <img
                              src={bankProof}
                              alt="Deposit Proof"
                              style={{
                                maxWidth: "200px",
                                maxHeight: "150px",
                                borderRadius: "8px",
                                border: "2px solid #4caf50",
                              }}
                            />
                          </div>
                        ) : (
                          <div>
                            <FaUpload
                              size={30}
                              style={{ color: "#4caf50", marginBottom: "10px" }}
                            />
                            <div
                              style={{ color: "#4caf50", fontWeight: "600" }}
                            >
                              Click to upload deposit slip
                            </div>
                            <div
                              style={{
                                color: "#666",
                                fontSize: "14px",
                                marginTop: "5px",
                              }}
                            >
                              JPG, PNG files accepted
                            </div>
                          </div>
                        )}
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* Error Message */}
              {msg && (
                <div
                  style={{
                    background: msg.includes("success")
                      ? "rgba(76, 175, 80, 0.1)"
                      : "rgba(244, 67, 54, 0.1)",
                    color: msg.includes("success") ? "#4caf50" : "#f44336",
                    padding: "15px",
                    borderRadius: "10px",
                    marginBottom: "25px",
                    border: `1px solid ${
                      msg.includes("success") ? "#4caf50" : "#f44336"
                    }`,
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  {msg.includes("success") ? (
                    <FaCheckCircle />
                  ) : (
                    <FaExclamationTriangle />
                  )}
                  {msg}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={
                  submitting ||
                  uploading ||
                  (method === "Bank" &&
                    (!bankProof ||
                      !bankDetails.name ||
                      !bankDetails.bank ||
                      !bankDetails.accNo ||
                      !bankDetails.branch))
                }
                style={{
                  width: "100%",
                  background: submitting
                    ? "#ccc"
                    : "linear-gradient(135deg, #4caf50 0%, #45a049 100%)",
                  color: "white",
                  border: "none",
                  padding: "18px 0",
                  borderRadius: "12px",
                  fontSize: "18px",
                  fontWeight: "600",
                  cursor: submitting ? "not-allowed" : "pointer",
                  transition: "all 0.3s ease",
                  boxShadow: "0 6px 20px rgba(76, 175, 80, 0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "12px",
                }}
                onMouseEnter={(e) => {
                  if (!submitting) {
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
                {submitting ? (
                  <>
                    <FaSpinner
                      style={{ animation: "spin 1s linear infinite" }}
                    />
                    Processing Payment...
                  </>
                ) : (
                  <>
                    <FaShieldAlt />
                    Complete Secure Payment
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div
            style={{
              background: "white",
              borderRadius: "20px",
              padding: "30px",
              boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
              height: "fit-content",
              position: "sticky",
              top: "20px",
            }}
          >
            <h3
              style={{
                margin: "0 0 25px 0",
                fontSize: "1.5rem",
                fontWeight: "600",
                color: "#2c3e50",
                borderBottom: "2px solid #f0f0f0",
                paddingBottom: "15px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <FaLeaf style={{ color: "#4caf50" }} />
              Order Summary
            </h3>

            {/* Items List */}
            <div style={{ marginBottom: "20px" }}>
              {items.map((item, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "12px 0",
                    borderBottom: "1px solid #f0f0f0",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      flex: 1,
                    }}
                  >
                    <img
                      src={item.image || "https://via.placeholder.com/50x50"}
                      alt={item.name}
                      style={{
                        width: "50px",
                        height: "50px",
                        borderRadius: "8px",
                        objectFit: "cover",
                      }}
                    />
                    <div>
                      <div
                        style={{
                          fontSize: "14px",
                          fontWeight: "600",
                          color: "#2c3e50",
                        }}
                      >
                        {item.name}
                      </div>
                      <div style={{ fontSize: "12px", color: "#666" }}>
                        Qty: {item.qty} × LKR {item.price}
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: "14px",
                      fontWeight: "600",
                      color: "#2e7d32",
                    }}
                  >
                    LKR {item.price * item.qty}
                  </div>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div style={{ marginBottom: "20px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "10px",
                  fontSize: "16px",
                }}
              >
                <span>Subtotal</span>
                <span>LKR {amount}</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "10px",
                  fontSize: "16px",
                  color: "#4caf50",
                }}
              >
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "15px",
                  fontSize: "16px",
                }}
              >
                <span>Tax (10%)</span>
                <span>LKR {Math.round(amount * 0.1)}</span>
              </div>
              <hr
                style={{
                  border: "none",
                  borderTop: "2px solid #f0f0f0",
                  margin: "15px 0",
                }}
              />
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "20px",
                  fontWeight: "700",
                  color: "#2c3e50",
                }}
              >
                <span>Total Amount</span>
                <span style={{ color: "#2e7d32" }}>
                  LKR {amount + Math.round(amount * 0.1)}
                </span>
              </div>
            </div>

            {/* Security Badge */}
            <div
              style={{
                background: "linear-gradient(135deg, #e8f5e8 0%, #f0f8f0 100%)",
                padding: "15px",
                borderRadius: "12px",
                textAlign: "center",
                border: "1px solid rgba(76, 175, 80, 0.2)",
              }}
            >
              <FaShieldAlt
                size={24}
                style={{ color: "#4caf50", marginBottom: "8px" }}
              />
              <div
                style={{
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#2e7d32",
                  marginBottom: "4px",
                }}
              >
                Secure Payment
              </div>
              <div style={{ fontSize: "12px", color: "#666" }}>
                Your payment information is encrypted and secure
              </div>
            </div>
          </div>
        </div>

        {/* Success Modal */}
        {showSuccessModal && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(0,0,0,0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 1000,
            }}
          >
            <div
              style={{
                background: "white",
                borderRadius: "20px",
                padding: "40px",
                maxWidth: "500px",
                width: "90%",
                textAlign: "center",
                boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
              }}
            >
              <FaCheckCircle
                size={80}
                style={{ color: "#4caf50", marginBottom: "30px" }}
              />
              <h2
                style={{
                  marginBottom: "20px",
                  color: "#2c3e50",
                  fontSize: "2rem",
                }}
              >
                Payment Successful!
              </h2>
              <p
                style={{
                  marginBottom: "30px",
                  color: "#666",
                  fontSize: "16px",
                  lineHeight: "1.5",
                }}
              >
                Thank you for your purchase! Your order has been confirmed and
                will be processed shortly. You will receive a confirmation email
                with tracking details.
              </p>
              <button
                onClick={handleSuccessClose}
                style={{
                  background:
                    "linear-gradient(135deg, #4caf50 0%, #45a049 100%)",
                  color: "white",
                  border: "none",
                  padding: "15px 40px",
                  borderRadius: "25px",
                  fontSize: "16px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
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

export default Payment;
