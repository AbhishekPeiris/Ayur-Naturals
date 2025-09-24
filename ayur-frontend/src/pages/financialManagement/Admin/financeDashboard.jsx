import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaDollarSign,
  FaChartLine,
  FaMoneyBillWave,
  FaUniversity,
  FaCheckCircle,
  FaTimesCircle,
  FaClock,
  FaEye,
  FaDownload,
  FaFilter,
  FaSearch,
  FaExclamationTriangle,
  FaSpinner,
  FaReceipt,
  FaUserTie,
  FaCalendarAlt,
  FaChartPie,
  FaArrowUp,
  FaArrowDown,
} from "react-icons/fa";

const FinanceDashboard = () => {
  const [payments, setPayments] = useState([]);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [methodFilter, setMethodFilter] = useState("all");
  const [sortField, setSortField] = useState("createdAt");
  const [sortDirection, setSortDirection] = useState("desc");
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [paymentToVerify, setPaymentToVerify] = useState(null);
  const [verifyAction, setVerifyAction] = useState("");

  const fetchData = async () => {
    setLoading(true);
    setMsg("");
    try {
      const api = import.meta.env.VITE_API_URL;
      const [payRes, repRes] = await Promise.all([
        axios.get(`${api}/api/financial/history`),
        axios.get(`${api}/api/financial/report`),
      ]);
      setPayments(payRes.data);
      setReport(repRes.data);
    } catch (err) {
      setMsg(
        "Failed to fetch data: " + (err.response?.data?.error || err.message)
      );
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const confirmVerify = (payment, action) => {
    setPaymentToVerify(payment);
    setVerifyAction(action);
    setShowVerifyModal(true);
  };

  const handleVerify = async () => {
    if (!paymentToVerify) return;

    setMsg("");
    try {
      await axios.patch(
        `${import.meta.env.VITE_API_URL}/api/financial/${
          paymentToVerify._id
        }/verify`,
        { status: verifyAction },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      setMsg("Payment status updated successfully.");
      await fetchData();
      setShowVerifyModal(false);
      setPaymentToVerify(null);
    } catch (err) {
      setMsg(
        "Failed to update payment status: " +
          (err.response?.data?.error || err.message)
      );
    }
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  // Filter and sort payments
  const filteredAndSortedPayments = payments
    .filter((payment) => {
      const matchesSearch =
        payment.user?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        payment.type.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus =
        statusFilter === "all" || payment.status === statusFilter;
      const matchesMethod =
        methodFilter === "all" || payment.paymentMethod === methodFilter;
      return matchesSearch && matchesStatus && matchesMethod;
    })
    .sort((a, b) => {
      let aValue = a[sortField];
      let bValue = b[sortField];

      if (typeof aValue === "string") {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (sortDirection === "asc") {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  // Calculate additional statistics
  const pendingPayments = payments.filter((p) => p.status === "pending").length;
  const verifiedPayments = payments.filter(
    (p) => p.status === "verified"
  ).length;
  const rejectedPayments = payments.filter(
    (p) => p.status === "rejected"
  ).length;
  const codPayments = payments.filter((p) => p.paymentMethod === "COD").length;
  const bankPayments = payments.filter(
    (p) => p.paymentMethod === "Bank"
  ).length;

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
            width: "60px",
            height: "60px",
            border: "4px solid #f3f3f3",
            borderTop: "4px solid #4caf50",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
          }}
        ></div>
        <p style={{ color: "#4caf50", fontSize: "18px", fontWeight: "600" }}>
          Loading financial data...
        </p>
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
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            background: "white",
            borderRadius: "20px",
            padding: "30px",
            marginBottom: "30px",
            boxShadow: "0 6px 25px rgba(0,0,0,0.08)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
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
              <FaChartLine style={{ color: "#4caf50" }} />
              Financial Dashboard
            </h1>
            <p style={{ margin: "5px 0 0 0", color: "#666", fontSize: "16px" }}>
              Monitor and manage payment transactions with advanced analytics
            </p>
          </div>

          <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
            <button
              onClick={() => window.print()}
              style={{
                background: "rgba(76, 175, 80, 0.1)",
                color: "#4caf50",
                border: "2px solid rgba(76, 175, 80, 0.3)",
                padding: "12px 20px",
                borderRadius: "12px",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: "600",
                transition: "all 0.3s ease",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <FaDownload />
              Export Report
            </button>
          </div>
        </div>

        {/* Statistics Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "25px",
            marginBottom: "30px",
          }}
        >
          <div
            style={{
              background: "linear-gradient(135deg, #4caf50 0%, #45a049 100%)",
              color: "white",
              padding: "25px",
              borderRadius: "16px",
              boxShadow: "0 6px 20px rgba(76, 175, 80, 0.3)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
              <FaDollarSign size={40} />
              <div>
                <div
                  style={{
                    fontSize: "14px",
                    opacity: 0.9,
                    marginBottom: "5px",
                  }}
                >
                  Total Revenue
                </div>
                <div style={{ fontSize: "2rem", fontWeight: "700" }}>
                  LKR {report?.totalAmount?.toLocaleString() || 0}
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              background: "linear-gradient(135deg, #2196f3 0%, #1976d2 100%)",
              color: "white",
              padding: "25px",
              borderRadius: "16px",
              boxShadow: "0 6px 20px rgba(33, 150, 243, 0.3)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
              <FaReceipt size={40} />
              <div>
                <div
                  style={{
                    fontSize: "14px",
                    opacity: 0.9,
                    marginBottom: "5px",
                  }}
                >
                  Total Transactions
                </div>
                <div style={{ fontSize: "2rem", fontWeight: "700" }}>
                  {report?.totalTransactions || 0}
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              background: "linear-gradient(135deg, #ff9800 0%, #f57c00 100%)",
              color: "white",
              padding: "25px",
              borderRadius: "16px",
              boxShadow: "0 6px 20px rgba(255, 152, 0, 0.3)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
              <FaClock size={40} />
              <div>
                <div
                  style={{
                    fontSize: "14px",
                    opacity: 0.9,
                    marginBottom: "5px",
                  }}
                >
                  Pending Payments
                </div>
                <div style={{ fontSize: "2rem", fontWeight: "700" }}>
                  {pendingPayments}
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              background: "linear-gradient(135deg, #9c27b0 0%, #7b1fa2 100%)",
              color: "white",
              padding: "25px",
              borderRadius: "16px",
              boxShadow: "0 6px 20px rgba(156, 39, 176, 0.3)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
              <FaCheckCircle size={40} />
              <div>
                <div
                  style={{
                    fontSize: "14px",
                    opacity: 0.9,
                    marginBottom: "5px",
                  }}
                >
                  Verified Payments
                </div>
                <div style={{ fontSize: "2rem", fontWeight: "700" }}>
                  {verifiedPayments}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Methods Overview */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "25px",
            marginBottom: "30px",
          }}
        >
          <div
            style={{
              background: "white",
              borderRadius: "16px",
              padding: "25px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
            }}
          >
            <h3
              style={{
                margin: "0 0 20px 0",
                fontSize: "1.3rem",
                fontWeight: "600",
                color: "#2c3e50",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <FaChartPie style={{ color: "#4caf50" }} />
              Payment Methods
            </h3>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "15px" }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "12px 16px",
                  background:
                    "linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)",
                  borderRadius: "8px",
                }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <FaMoneyBillWave style={{ color: "#2196f3" }} />
                  <span style={{ fontWeight: "600" }}>Cash on Delivery</span>
                </div>
                <span
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: "700",
                    color: "#1976d2",
                  }}
                >
                  {codPayments}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "12px 16px",
                  background:
                    "linear-gradient(135deg, #e8f5e8 0%, #c8e6c9 100%)",
                  borderRadius: "8px",
                }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <FaUniversity style={{ color: "#4caf50" }} />
                  <span style={{ fontWeight: "600" }}>Bank Transfer</span>
                </div>
                <span
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: "700",
                    color: "#2e7d32",
                  }}
                >
                  {bankPayments}
                </span>
              </div>
            </div>
          </div>

          <div
            style={{
              background: "white",
              borderRadius: "16px",
              padding: "25px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
            }}
          >
            <h3
              style={{
                margin: "0 0 20px 0",
                fontSize: "1.3rem",
                fontWeight: "600",
                color: "#2c3e50",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <FaUserTie style={{ color: "#4caf50" }} />
              Payment Status
            </h3>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "15px" }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "12px 16px",
                  background:
                    "linear-gradient(135deg, #e8f5e8 0%, #c8e6c9 100%)",
                  borderRadius: "8px",
                }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <FaCheckCircle style={{ color: "#4caf50" }} />
                  <span style={{ fontWeight: "600" }}>Verified</span>
                </div>
                <span
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: "700",
                    color: "#2e7d32",
                  }}
                >
                  {verifiedPayments}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "12px 16px",
                  background:
                    "linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%)",
                  borderRadius: "8px",
                }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <FaClock style={{ color: "#ff9800" }} />
                  <span style={{ fontWeight: "600" }}>Pending</span>
                </div>
                <span
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: "700",
                    color: "#e65100",
                  }}
                >
                  {pendingPayments}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "12px 16px",
                  background:
                    "linear-gradient(135deg, #ffebee 0%, #ffcdd2 100%)",
                  borderRadius: "8px",
                }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <FaTimesCircle style={{ color: "#f44336" }} />
                  <span style={{ fontWeight: "600" }}>Rejected</span>
                </div>
                <span
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: "700",
                    color: "#c62828",
                  }}
                >
                  {rejectedPayments}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Message Display */}
        {msg && (
          <div
            style={{
              background: msg.includes("successfully")
                ? "rgba(76, 175, 80, 0.1)"
                : "rgba(244, 67, 54, 0.1)",
              color: msg.includes("successfully") ? "#4caf50" : "#f44336",
              padding: "15px 20px",
              borderRadius: "12px",
              marginBottom: "25px",
              border: `1px solid ${
                msg.includes("successfully") ? "#4caf50" : "#f44336"
              }`,
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            {msg.includes("successfully") ? (
              <FaCheckCircle />
            ) : (
              <FaExclamationTriangle />
            )}
            {msg}
          </div>
        )}

        {/* Search and Filter Section */}
        <div
          style={{
            background: "white",
            borderRadius: "16px",
            padding: "25px",
            marginBottom: "25px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
            display: "flex",
            gap: "20px",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              flex: "1",
              minWidth: "250px",
            }}
          >
            <FaSearch style={{ color: "#4caf50", fontSize: "18px" }} />
            <input
              type="text"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                flex: "1",
                padding: "12px 16px",
                border: "2px solid #e0e0e0",
                borderRadius: "10px",
                fontSize: "16px",
                outline: "none",
                transition: "border-color 0.3s ease",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#4caf50")}
              onBlur={(e) => (e.target.style.borderColor = "#e0e0e0")}
            />
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
              flexWrap: "wrap",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <FaFilter style={{ color: "#4caf50", fontSize: "16px" }} />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                style={{
                  padding: "10px 14px",
                  border: "2px solid #e0e0e0",
                  borderRadius: "8px",
                  fontSize: "14px",
                  outline: "none",
                  cursor: "pointer",
                }}
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="verified">Verified</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>

            <select
              value={methodFilter}
              onChange={(e) => setMethodFilter(e.target.value)}
              style={{
                padding: "10px 14px",
                border: "2px solid #e0e0e0",
                borderRadius: "8px",
                fontSize: "14px",
                outline: "none",
                cursor: "pointer",
              }}
            >
              <option value="all">All Methods</option>
              <option value="COD">Cash on Delivery</option>
              <option value="Bank">Bank Transfer</option>
            </select>
          </div>
        </div>

        {/* Payments Table */}
        <div
          style={{
            background: "white",
            borderRadius: "16px",
            boxShadow: "0 6px 25px rgba(0,0,0,0.08)",
            overflow: "hidden",
          }}
        >
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: "15px",
              }}
            >
              <thead>
                <tr
                  style={{
                    background:
                      "linear-gradient(135deg, #f8f9fa 0%, #e8f5e8 100%)",
                    borderBottom: "2px solid #e0e0e0",
                  }}
                >
                  {Object.keys({
                    user: "User",
                    type: "Type",
                    amount: "Amount",
                    paymentMethod: "Method",
                    status: "Status",
                    createdAt: "Date",
                  }).map((key) => (
                    <th
                      key={key}
                      style={{
                        padding: "18px 15px",
                        textAlign: "left",
                        fontWeight: "600",
                        color: "#2c3e50",
                        cursor: "pointer",
                        transition: "background 0.3s ease",
                      }}
                      onClick={() => handleSort(key)}
                      onMouseEnter={(e) =>
                        (e.target.style.background = "rgba(76, 175, 80, 0.1)")
                      }
                      onMouseLeave={(e) =>
                        (e.target.style.background = "transparent")
                      }
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                        }}
                      >
                        {key === "user" ? (
                          <FaUserTie size={16} style={{ color: "#4caf50" }} />
                        ) : null}
                        {key === "type" ? (
                          <FaReceipt size={16} style={{ color: "#4caf50" }} />
                        ) : null}
                        {key === "amount" ? (
                          <FaDollarSign
                            size={16}
                            style={{ color: "#4caf50" }}
                          />
                        ) : null}
                        {key === "paymentMethod" ? (
                          <FaUniversity
                            size={16}
                            style={{ color: "#4caf50" }}
                          />
                        ) : null}
                        {key === "status" ? (
                          <FaCheckCircle
                            size={16}
                            style={{ color: "#4caf50" }}
                          />
                        ) : null}
                        {key === "createdAt" ? (
                          <FaCalendarAlt
                            size={16}
                            style={{ color: "#4caf50" }}
                          />
                        ) : null}
                        {
                          {
                            user: "User",
                            type: "Type",
                            amount: "Amount",
                            paymentMethod: "Method",
                            status: "Status",
                            createdAt: "Date",
                          }[key]
                        }
                        {sortField === key &&
                          (sortDirection === "asc" ? (
                            <FaArrowUp size={12} style={{ color: "#4caf50" }} />
                          ) : (
                            <FaArrowDown
                              size={12}
                              style={{ color: "#4caf50" }}
                            />
                          ))}
                      </div>
                    </th>
                  ))}
                  <th
                    style={{
                      padding: "18px 15px",
                      textAlign: "center",
                      fontWeight: "600",
                      color: "#2c3e50",
                    }}
                  >
                    Proof
                  </th>
                  <th
                    style={{
                      padding: "18px 15px",
                      textAlign: "center",
                      fontWeight: "600",
                      color: "#2c3e50",
                    }}
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredAndSortedPayments.map((payment, index) => (
                  <tr
                    key={payment._id}
                    style={{
                      borderBottom: "1px solid #f0f0f0",
                      background: index % 2 === 0 ? "#fafafa" : "white",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background =
                        "rgba(76, 175, 80, 0.05)";
                      e.currentTarget.style.transform = "translateX(5px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background =
                        index % 2 === 0 ? "#fafafa" : "white";
                      e.currentTarget.style.transform = "translateX(0)";
                    }}
                  >
                    <td
                      style={{
                        padding: "15px",
                        fontWeight: "600",
                        color: "#2c3e50",
                      }}
                    >
                      {payment.user}
                    </td>
                    <td style={{ padding: "15px" }}>
                      <span
                        style={{
                          background: "rgba(76, 175, 80, 0.1)",
                          color: "#4caf50",
                          padding: "4px 10px",
                          borderRadius: "12px",
                          fontSize: "12px",
                          fontWeight: "600",
                          textTransform: "capitalize",
                        }}
                      >
                        {payment.type}
                      </span>
                    </td>
                    <td
                      style={{
                        padding: "15px",
                        fontWeight: "600",
                        color: "#2e7d32",
                      }}
                    >
                      LKR {payment.amount.toLocaleString()}
                    </td>
                    <td style={{ padding: "15px" }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                        }}
                      >
                        {payment.paymentMethod === "COD" ? (
                          <FaMoneyBillWave style={{ color: "#2196f3" }} />
                        ) : (
                          <FaUniversity style={{ color: "#4caf50" }} />
                        )}
                        <span>{payment.paymentMethod}</span>
                      </div>
                    </td>
                    <td style={{ padding: "15px", textAlign: "center" }}>
                      <span
                        style={{
                          padding: "6px 12px",
                          borderRadius: "12px",
                          fontSize: "13px",
                          fontWeight: "600",
                          background:
                            payment.status === "verified"
                              ? "#c8e6c9"
                              : payment.status === "pending"
                              ? "#ffe0b2"
                              : "#ffcdd2",
                          color:
                            payment.status === "verified"
                              ? "#2e7d32"
                              : payment.status === "pending"
                              ? "#e65100"
                              : "#c62828",
                        }}
                      >
                        {payment.status.charAt(0).toUpperCase() +
                          payment.status.slice(1)}
                      </span>
                    </td>
                    <td style={{ padding: "15px", color: "#666" }}>
                      {new Date(payment.createdAt).toLocaleDateString()}
                    </td>
                    <td style={{ padding: "15px", textAlign: "center" }}>
                      {payment.bankProof &&
                      payment.bankProof.startsWith("http") ? (
                        <a
                          href={payment.bankProof}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "5px",
                            color: "#4caf50",
                            textDecoration: "none",
                            padding: "6px 12px",
                            background: "rgba(76, 175, 80, 0.1)",
                            borderRadius: "8px",
                            fontSize: "12px",
                            fontWeight: "600",
                          }}
                        >
                          <FaEye size={12} />
                          View Image
                        </a>
                      ) : payment.bankProof ? (
                        <button
                          style={{
                            background: "rgba(33, 150, 243, 0.1)",
                            color: "#2196f3",
                            border: "none",
                            padding: "6px 12px",
                            borderRadius: "8px",
                            cursor: "pointer",
                            fontSize: "12px",
                            fontWeight: "600",
                            display: "flex",
                            alignItems: "center",
                            gap: "5px",
                          }}
                          onClick={() =>
                            alert(
                              `Bank Details:\nName: ${payment.bankDetails?.name}\nBank: ${payment.bankDetails?.bank}\nAccount: ${payment.bankDetails?.accNo}\nBranch: ${payment.bankDetails?.branch}`
                            )
                          }
                        >
                          <FaEye size={12} />
                          Details
                        </button>
                      ) : (
                        <span style={{ color: "#999", fontSize: "14px" }}>
                          -
                        </span>
                      )}
                    </td>
                    <td style={{ padding: "15px", textAlign: "center" }}>
                      {payment.paymentMethod === "Bank" &&
                        payment.status === "pending" && (
                          <div
                            style={{
                              display: "flex",
                              gap: "8px",
                              justifyContent: "center",
                            }}
                          >
                            <button
                              onClick={() => confirmVerify(payment, "verified")}
                              style={{
                                background:
                                  "linear-gradient(135deg, #4caf50 0%, #45a049 100%)",
                                color: "white",
                                border: "none",
                                padding: "8px 12px",
                                borderRadius: "8px",
                                cursor: "pointer",
                                transition: "all 0.3s ease",
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                fontSize: "12px",
                                fontWeight: "600",
                              }}
                              onMouseEnter={(e) => {
                                e.target.style.transform = "translateY(-2px)";
                                e.target.style.boxShadow =
                                  "0 4px 12px rgba(76, 175, 80, 0.3)";
                              }}
                              onMouseLeave={(e) => {
                                e.target.style.transform = "translateY(0)";
                                e.target.style.boxShadow = "none";
                              }}
                            >
                              <FaCheckCircle size={12} />
                              Verify
                            </button>
                            <button
                              onClick={() => confirmVerify(payment, "rejected")}
                              style={{
                                background:
                                  "linear-gradient(135deg, #f44336 0%, #d32f2f 100%)",
                                color: "white",
                                border: "none",
                                padding: "8px 12px",
                                borderRadius: "8px",
                                cursor: "pointer",
                                transition: "all 0.3s ease",
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                fontSize: "12px",
                                fontWeight: "600",
                              }}
                              onMouseEnter={(e) => {
                                e.target.style.transform = "translateY(-2px)";
                                e.target.style.boxShadow =
                                  "0 4px 12px rgba(244, 67, 54, 0.3)";
                              }}
                              onMouseLeave={(e) => {
                                e.target.style.transform = "translateY(0)";
                                e.target.style.boxShadow = "none";
                              }}
                            >
                              <FaTimesCircle size={12} />
                              Reject
                            </button>
                          </div>
                        )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* No Results */}
        {filteredAndSortedPayments.length === 0 && (
          <div
            style={{
              background: "white",
              borderRadius: "16px",
              padding: "60px 40px",
              textAlign: "center",
              boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
              marginTop: "25px",
            }}
          >
            <FaReceipt
              size={60}
              style={{ color: "#4caf50", marginBottom: "20px", opacity: 0.3 }}
            />
            <h3
              style={{
                color: "#666",
                fontSize: "1.5rem",
                marginBottom: "10px",
              }}
            >
              No transactions found
            </h3>
            <p style={{ color: "#999" }}>
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}

        {/* Verify Confirmation Modal */}
        {showVerifyModal && (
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
              {verifyAction === "verified" ? (
                <FaCheckCircle
                  size={60}
                  style={{ color: "#4caf50", marginBottom: "25px" }}
                />
              ) : (
                <FaTimesCircle
                  size={60}
                  style={{ color: "#f44336", marginBottom: "25px" }}
                />
              )}
              <h2
                style={{
                  marginBottom: "15px",
                  color: "#2c3e50",
                  fontSize: "1.8rem",
                }}
              >
                {verifyAction === "verified"
                  ? "Verify Payment?"
                  : "Reject Payment?"}
              </h2>
              <p
                style={{
                  marginBottom: "30px",
                  color: "#666",
                  fontSize: "16px",
                  lineHeight: "1.5",
                }}
              >
                Are you sure you want to{" "}
                {verifyAction === "verified" ? "verify" : "reject"} this payment
                from <strong>{paymentToVerify?.user}</strong> for LKR{" "}
                {paymentToVerify?.amount}?
              </p>
              <div
                style={{
                  display: "flex",
                  gap: "15px",
                  justifyContent: "center",
                }}
              >
                <button
                  onClick={() => setShowVerifyModal(false)}
                  style={{
                    background: "#f0f0f0",
                    color: "#666",
                    border: "none",
                    padding: "14px 28px",
                    borderRadius: "12px",
                    cursor: "pointer",
                    fontWeight: "600",
                    fontSize: "16px",
                    transition: "all 0.3s ease",
                  }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleVerify}
                  style={{
                    background:
                      verifyAction === "verified"
                        ? "linear-gradient(135deg, #4caf50 0%, #45a049 100%)"
                        : "linear-gradient(135deg, #f44336 0%, #d32f2f 100%)",
                    color: "white",
                    border: "none",
                    padding: "14px 28px",
                    borderRadius: "12px",
                    cursor: "pointer",
                    fontWeight: "600",
                    fontSize: "16px",
                    transition: "all 0.3s ease",
                  }}
                >
                  {verifyAction === "verified"
                    ? "Verify Payment"
                    : "Reject Payment"}
                </button>
              </div>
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

export default FinanceDashboard;
