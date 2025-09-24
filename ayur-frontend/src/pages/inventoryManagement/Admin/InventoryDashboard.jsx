import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaChartBar,
  FaBoxes,
  FaExclamationTriangle,
  FaEye,
  FaEyeSlash,
  FaSearch,
  FaFilter,
  FaDownload,
  FaLeaf,
  FaArrowUp,
  FaArrowDown,
  FaCheckCircle,
  FaTimesCircle,
  FaDollarSign,
  FaCubes,
  FaWarehouse,
} from "react-icons/fa";

const InventoryDashboard = () => {
  const [products, setProducts] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortField, setSortField] = useState("name");
  const [sortDirection, setSortDirection] = useState("asc");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const navigate = useNavigate();

  const fetchData = async () => {
    setLoading(true);
    try {
      const api = import.meta.env.VITE_API_URL;
      const [prodRes, lowRes, repRes] = await Promise.all([
        axios.get(`${api}/api/inventory`),
        axios.get(`${api}/api/inventory/low-stock?threshold=5`),
        axios.get(`${api}/api/inventory/report`),
      ]);
      setProducts(prodRes.data);
      setLowStock(lowRes.data);
      setReport(repRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const confirmDelete = (product) => {
    setProductToDelete(product);
    setShowDeleteModal(true);
  };

  const handleDelete = async () => {
    if (!productToDelete) return;
    try {
      await axios.delete(
        `${import.meta.env.VITE_API_URL}/api/inventory/${productToDelete._id}`
      );
      await fetchData();
      setShowDeleteModal(false);
      setProductToDelete(null);
    } catch (error) {
      console.error("Error deleting product:", error);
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

  // Filter and sort products
  const filteredAndSortedProducts = products
    .filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        categoryFilter === "all" || product.category === categoryFilter;
      return matchesSearch && matchesCategory;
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

  // Get unique categories
  const categories = [...new Set(products.map((p) => p.category))];

  // Calculate statistics
  const totalValue = products.reduce(
    (sum, product) => sum + product.price * product.stock,
    0
  );
  const outOfStock = products.filter((p) => p.stock === 0).length;
  const lowStockCount = products.filter(
    (p) => p.stock > 0 && p.stock <= 5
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
          Loading inventory data...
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
              <FaWarehouse style={{ color: "#4caf50" }} />
              Inventory Management
            </h1>
            <p style={{ margin: "5px 0 0 0", color: "#666", fontSize: "16px" }}>
              Manage your Ayurvedic product inventory with advanced analytics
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

            <Link to="/admin/inventory/add">
              <button
                style={{
                  background:
                    "linear-gradient(135deg, #4caf50 0%, #45a049 100%)",
                  color: "white",
                  border: "none",
                  padding: "12px 24px",
                  borderRadius: "12px",
                  fontSize: "16px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  boxShadow: "0 4px 15px rgba(76, 175, 80, 0.3)",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow =
                    "0 6px 20px rgba(76, 175, 80, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow =
                    "0 4px 15px rgba(76, 175, 80, 0.3)";
                }}
              >
                <FaPlus />
                Add New Product
              </button>
            </Link>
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
              <FaCubes size={40} />
              <div>
                <div
                  style={{
                    fontSize: "14px",
                    opacity: 0.9,
                    marginBottom: "5px",
                  }}
                >
                  Total Products
                </div>
                <div style={{ fontSize: "2rem", fontWeight: "700" }}>
                  {report?.totalProducts || 0}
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
              <FaBoxes size={40} />
              <div>
                <div
                  style={{
                    fontSize: "14px",
                    opacity: 0.9,
                    marginBottom: "5px",
                  }}
                >
                  Total Stock
                </div>
                <div style={{ fontSize: "2rem", fontWeight: "700" }}>
                  {report?.totalStock || 0}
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
              <FaExclamationTriangle size={40} />
              <div>
                <div
                  style={{
                    fontSize: "14px",
                    opacity: 0.9,
                    marginBottom: "5px",
                  }}
                >
                  Low Stock Items
                </div>
                <div style={{ fontSize: "2rem", fontWeight: "700" }}>
                  {lowStockCount}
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
              <FaDollarSign size={40} />
              <div>
                <div
                  style={{
                    fontSize: "14px",
                    opacity: 0.9,
                    marginBottom: "5px",
                  }}
                >
                  Total Value
                </div>
                <div style={{ fontSize: "2rem", fontWeight: "700" }}>
                  LKR {totalValue.toLocaleString()}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Low Stock Alert */}
        {lowStock.length > 0 && (
          <div
            style={{
              background: "linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%)",
              border: "1px solid rgba(255, 152, 0, 0.3)",
              borderRadius: "16px",
              padding: "25px",
              marginBottom: "30px",
              boxShadow: "0 4px 15px rgba(255, 152, 0, 0.1)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "15px",
              }}
            >
              <FaExclamationTriangle
                style={{ color: "#ff9800", fontSize: "24px" }}
              />
              <h3
                style={{
                  margin: "0",
                  fontSize: "1.3rem",
                  fontWeight: "600",
                  color: "#e65100",
                }}
              >
                Low Stock Alerts ({lowStock.length} items)
              </h3>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "12px",
              }}
            >
              {lowStock.map((item) => (
                <div
                  key={item._id}
                  style={{
                    background: "white",
                    padding: "12px 16px",
                    borderRadius: "8px",
                    border: "1px solid rgba(255, 152, 0, 0.2)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span style={{ fontWeight: "500" }}>{item.name}</span>
                  <span
                    style={{
                      background: "#ff5722",
                      color: "white",
                      padding: "4px 8px",
                      borderRadius: "12px",
                      fontSize: "12px",
                      fontWeight: "600",
                    }}
                  >
                    Stock: {item.stock}
                  </span>
                </div>
              ))}
            </div>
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
              placeholder="Search products..."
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

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <FaFilter style={{ color: "#4caf50", fontSize: "16px" }} />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              style={{
                padding: "12px 16px",
                border: "2px solid #e0e0e0",
                borderRadius: "10px",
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

        {/* Products Table */}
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
                  {[
                    {
                      key: "name",
                      label: "Product Name",
                      icon: FaLeaf,
                    },
                    {
                      key: "category",
                      label: "Category",
                      icon: FaBoxes,
                    },
                    {
                      key: "price",
                      label: "Price",
                      icon: FaDollarSign,
                    },
                    {
                      key: "stock",
                      label: "Stock",
                      icon: FaCubes,
                    },
                    {
                      key: "visible",
                      label: "Visibility",
                      icon: FaEye,
                    },
                  ].map(({ key, label, icon: Icon }) => (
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
                        <Icon size={16} style={{ color: "#4caf50" }} />
                        {label}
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
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredAndSortedProducts.map((product, index) => (
                  <tr
                    key={product._id}
                    style={{
                      borderBottom: "1px solid #f0f0f0",
                      background:
                        product.stock <= 5
                          ? product.stock === 0
                            ? "#ffebee"
                            : "#fff3e0"
                          : index % 2 === 0
                          ? "#fafafa"
                          : "white",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background =
                        "rgba(76, 175, 80, 0.05)";
                      e.currentTarget.style.transform = "translateX(5px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background =
                        product.stock <= 5
                          ? product.stock === 0
                            ? "#ffebee"
                            : "#fff3e0"
                          : index % 2 === 0
                          ? "#fafafa"
                          : "white";
                      e.currentTarget.style.transform = "translateX(0)";
                    }}
                  >
                    <td style={{ padding: "15px" }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                        }}
                      >
                        <img
                          src={
                            product.image ||
                            "https://via.placeholder.com/50x50?text=Product"
                          }
                          alt={product.name}
                          style={{
                            width: "50px",
                            height: "50px",
                            borderRadius: "8px",
                            objectFit: "cover",
                            border: "2px solid #e0e0e0",
                          }}
                        />
                        <div>
                          <div
                            style={{
                              fontWeight: "600",
                              color: "#2c3e50",
                              marginBottom: "4px",
                            }}
                          >
                            {product.name}
                          </div>
                          <div style={{ fontSize: "12px", color: "#666" }}>
                            {product.description?.substring(0, 30)}...
                          </div>
                        </div>
                      </div>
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
                        }}
                      >
                        {product.category}
                      </span>
                    </td>
                    <td
                      style={{
                        padding: "15px",
                        fontWeight: "600",
                        color: "#2e7d32",
                      }}
                    >
                      LKR {product.price}
                    </td>
                    <td style={{ padding: "15px" }}>
                      <span
                        style={{
                          padding: "6px 12px",
                          borderRadius: "12px",
                          fontSize: "13px",
                          fontWeight: "600",
                          background:
                            product.stock === 0
                              ? "#ffcdd2"
                              : product.stock <= 5
                              ? "#ffe0b2"
                              : "#c8e6c9",
                          color:
                            product.stock === 0
                              ? "#c62828"
                              : product.stock <= 5
                              ? "#e65100"
                              : "#2e7d32",
                        }}
                      >
                        {product.stock}
                      </span>
                    </td>
                    <td style={{ padding: "15px", textAlign: "center" }}>
                      {product.visible ? (
                        <FaCheckCircle
                          style={{ color: "#4caf50", fontSize: "18px" }}
                        />
                      ) : (
                        <FaTimesCircle
                          style={{ color: "#f44336", fontSize: "18px" }}
                        />
                      )}
                    </td>
                    <td style={{ padding: "15px", textAlign: "center" }}>
                      <div
                        style={{
                          display: "flex",
                          gap: "8px",
                          justifyContent: "center",
                        }}
                      >
                        <button
                          onClick={() =>
                            navigate(`/admin/inventory/edit/${product._id}`)
                          }
                          style={{
                            background:
                              "linear-gradient(135deg, #2196f3 0%, #1976d2 100%)",
                            color: "white",
                            border: "none",
                            padding: "8px 12px",
                            borderRadius: "8px",
                            cursor: "pointer",
                            transition: "all 0.3s ease",
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                            fontSize: "14px",
                            fontWeight: "500",
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.transform = "translateY(-2px)";
                            e.target.style.boxShadow =
                              "0 4px 12px rgba(33, 150, 243, 0.3)";
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.transform = "translateY(0)";
                            e.target.style.boxShadow = "none";
                          }}
                        >
                          <FaEdit size={14} />
                          Edit
                        </button>
                        <button
                          onClick={() => confirmDelete(product)}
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
                            fontSize: "14px",
                            fontWeight: "500",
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
                          <FaTrash size={14} />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* No Results */}
        {filteredAndSortedProducts.length === 0 && (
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
            <FaBoxes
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
              No products found
            </h3>
            <p style={{ color: "#999" }}>
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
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
              <FaTrash
                size={60}
                style={{ color: "#f44336", marginBottom: "25px" }}
              />
              <h2
                style={{
                  marginBottom: "15px",
                  color: "#2c3e50",
                  fontSize: "1.8rem",
                }}
              >
                Delete Product?
              </h2>
              <p
                style={{
                  marginBottom: "30px",
                  color: "#666",
                  fontSize: "16px",
                  lineHeight: "1.5",
                }}
              >
                Are you sure you want to delete "
                <strong>{productToDelete?.name}</strong>"? This action cannot be
                undone.
              </p>
              <div
                style={{
                  display: "flex",
                  gap: "15px",
                  justifyContent: "center",
                }}
              >
                <button
                  onClick={() => setShowDeleteModal(false)}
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
                  onClick={handleDelete}
                  style={{
                    background:
                      "linear-gradient(135deg, #f44336 0%, #d32f2f 100%)",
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
                  Delete Product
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

export default InventoryDashboard;
