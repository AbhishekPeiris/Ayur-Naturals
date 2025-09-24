import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const InventoryDashboard = () => {
  const [products, setProducts] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchData = async () => {
    setLoading(true);
    const api = import.meta.env.VITE_API_URL;
    const [prodRes, lowRes, repRes] = await Promise.all([
      axios.get(`${api}/api/inventory`),
      axios.get(`${api}/api/inventory/low-stock?threshold=5`),
      axios.get(`${api}/api/inventory/report`),
    ]);
    setProducts(prodRes.data);
    setLowStock(lowRes.data);
    setReport(repRes.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await axios.delete(`${import.meta.env.VITE_API_URL}/api/inventory/${id}`);
    fetchData();
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: 32 }}>
      <h2 style={{ color: "#388e3c", marginBottom: 24, textAlign: "center" }}>
        Inventory Dashboard
      </h2>
      <div style={{ margin: "16px 0", textAlign: "right" }}>
        <Link to="/admin/inventory/add">
          <button
            style={{
              background: "#388e3c",
              color: "#fff",
              padding: "10px 22px",
              border: "none",
              borderRadius: 8,
              fontWeight: 600,
              fontSize: 16,
              boxShadow: "0 2px 8px rgba(56,142,60,0.08)",
              cursor: "pointer",
            }}
          >
            + Add Product
          </button>
        </Link>
      </div>
      <div
        style={{
          margin: "24px 0",
          background: "#fffde7",
          padding: 18,
          borderRadius: 10,
          boxShadow: "0 2px 8px rgba(251,192,45,0.08)",
        }}
      >
        <b>Low Stock Alerts:</b>
        {lowStock.length === 0 ? (
          <span style={{ color: "#388e3c", marginLeft: 8 }}>
            No low stock items.
          </span>
        ) : (
          <ul style={{ margin: "8px 0 0 0" }}>
            {lowStock.map((item) => (
              <li key={item._id}>
                {item.name} (Stock:{" "}
                <b style={{ color: "#d32f2f" }}>{item.stock}</b>)
              </li>
            ))}
          </ul>
        )}
      </div>
      <div
        style={{
          margin: "24px 0",
          background: "#e3f2fd",
          padding: 18,
          borderRadius: 10,
          boxShadow: "0 2px 8px rgba(33,150,243,0.08)",
        }}
      >
        <b>Inventory Report:</b>
        {report && (
          <div style={{ marginTop: 8 }}>
            <div>
              Total Products: <b>{report.totalProducts}</b>
            </div>
            <div>
              Total Stock: <b>{report.totalStock}</b>
            </div>
          </div>
        )}
      </div>
      <div
        style={{
          overflowX: "auto",
          background: "#fff",
          borderRadius: 12,
          boxShadow: "0 2px 12px rgba(60,60,60,0.08)",
          padding: 12,
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: 12,
            fontSize: 15,
          }}
        >
          <thead>
            <tr style={{ background: "#f5f5f5" }}>
              <th style={{ padding: 10 }}>Name</th>
              <th style={{ padding: 10 }}>Category</th>
              <th style={{ padding: 10 }}>Price</th>
              <th style={{ padding: 10 }}>Stock</th>
              <th style={{ padding: 10 }}>Visible</th>
              <th style={{ padding: 10 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((prod) => (
              <tr
                key={prod._id}
                style={{
                  borderBottom: "1px solid #eee",
                  background: prod.stock <= 5 ? "#fff3e0" : "#fff",
                  transition: "background 0.2s",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.background = "#f1f8e9")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.background =
                    prod.stock <= 5 ? "#fff3e0" : "#fff")
                }
              >
                <td style={{ padding: 10 }}>{prod.name}</td>
                <td style={{ padding: 10 }}>{prod.category}</td>
                <td style={{ padding: 10 }}>LKR {prod.price}</td>
                <td
                  style={{
                    padding: 10,
                    color: prod.stock <= 5 ? "#d32f2f" : "#388e3c",
                    fontWeight: prod.stock <= 5 ? 600 : 400,
                  }}
                >
                  {prod.stock}
                </td>
                <td style={{ padding: 10 }}>{prod.visible ? "Yes" : "No"}</td>
                <td style={{ padding: 10 }}>
                  <button
                    onClick={() =>
                      navigate(`/admin/inventory/edit/${prod._id}`)
                    }
                    style={{
                      marginRight: 8,
                      background: "#1976d2",
                      color: "#fff",
                      border: "none",
                      borderRadius: 6,
                      padding: "6px 16px",
                      fontWeight: 500,
                      cursor: "pointer",
                      transition: "background 0.2s",
                    }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.background = "#1251a0")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.background = "#1976d2")
                    }
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(prod._id)}
                    style={{
                      background: "#d32f2f",
                      color: "#fff",
                      border: "none",
                      borderRadius: 6,
                      padding: "6px 16px",
                      fontWeight: 500,
                      cursor: "pointer",
                      transition: "background 0.2s",
                    }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.background = "#a31515")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.background = "#d32f2f")
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InventoryDashboard;
