import React, { useEffect, useState } from "react";
import axios from "axios";

const FinanceDashboard = () => {
    const [payments, setPayments] = useState([]);
    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(true);
    const [msg, setMsg] = useState("");

    const fetchData = async () => {
        setLoading(true);
        const api = import.meta.env.VITE_API_URL;
        const [payRes, repRes] = await Promise.all([
            axios.get(`${api}/api/financial/history`, {
                // headers: { ...admin auth if needed }
            }),
            axios.get(`${api}/api/financial/report`, {
                // headers: { ...admin auth if needed }
            }),
        ]);
        setPayments(payRes.data);
        setReport(repRes.data);
        setLoading(false);
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleVerify = async (id, status) => {
        setMsg("");
        try {
            await axios.patch(
                `${import.meta.env.VITE_API_URL}/api/financial/${id}/verify`,
                { status },
                {
                    // headers: { ...admin auth if needed }
                }
            );
            setMsg("Payment status updated.");
            fetchData();
        } catch (err) {
            setMsg("Failed to update payment status.");
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div style={{ maxWidth: 1200, margin: "40px auto", padding: 24 }}>
            <h2 style={{ textAlign: "center", marginBottom: 24 }}>Financial Dashboard</h2>
            <div style={{ marginBottom: 24, background: "#e3f2fd", padding: 16, borderRadius: 8 }}>
                <b>Financial Report:</b>
                {report && (
                    <div style={{ marginTop: 8 }}>
                        <div>Total Transactions: <b>{report.totalTransactions}</b></div>
                        <div>Total Amount: <b>LKR {report.totalAmount}</b></div>
                    </div>
                )}
            </div>
            {msg && <div style={{ color: msg.includes("updated") ? "green" : "red", marginBottom: 12 }}>{msg}</div>}
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 15 }}>
                <thead>
                    <tr style={{ background: "#f5f5f5" }}>
                        <th style={{ padding: 10 }}>User</th>
                        <th style={{ padding: 10 }}>Type</th>
                        <th style={{ padding: 10 }}>Amount</th>
                        <th style={{ padding: 10 }}>Method</th>
                        <th style={{ padding: 10 }}>Status</th>
                        <th style={{ padding: 10 }}>Proof</th>
                        <th style={{ padding: 10 }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {payments.map((p) => (
                        <tr key={p._id} style={{ borderBottom: "1px solid #eee" }}>
                            <td style={{ padding: 10 }}>{p.user}</td>
                            <td style={{ padding: 10 }}>{p.type}</td>
                            <td style={{ padding: 10 }}>LKR {p.amount}</td>
                            <td style={{ padding: 10 }}>{p.paymentMethod}</td>
                            <td style={{ padding: 10 }}>{p.status}</td>
                            <td style={{ padding: 10 }}>
                                {p.bankProof ? (
                                    <a href={p.bankProof} target="_blank" rel="noopener noreferrer">
                                        <img src={p.bankProof} alt="Proof" style={{ width: 60, borderRadius: 6 }} />
                                    </a>
                                ) : (
                                    "-"
                                )}
                            </td>
                            <td style={{ padding: 10 }}>
                                {p.paymentMethod === "Bank" && p.status === "pending" && (
                                    <>
                                        <button
                                            onClick={() => handleVerify(p._id, "verified")}
                                            style={{
                                                background: "#388e3c",
                                                color: "#fff",
                                                border: "none",
                                                borderRadius: 6,
                                                padding: "6px 14px",
                                                marginRight: 8,
                                                cursor: "pointer",
                                            }}
                                        >
                                            Verify
                                        </button>
                                        <button
                                            onClick={() => handleVerify(p._id, "rejected")}
                                            style={{
                                                background: "#d32f2f",
                                                color: "#fff",
                                                border: "none",
                                                borderRadius: 6,
                                                padding: "6px 14px",
                                                cursor: "pointer",
                                            }}
                                        >
                                            Reject
                                        </button>
                                    </>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default FinanceDashboard;
