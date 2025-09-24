import React, { useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";

const Payment = () => {
    const location = useLocation();
    let { items = [], amount = 0, type = "product" } = location.state || {};
    if (!items.length) {
        // fallback to localStorage if state is missing
        const pending = JSON.parse(localStorage.getItem("pending_payment") || "{}");
        items = pending.items || [];
        amount = pending.amount || 0;
        type = pending.type || "product";
    }
    const [method, setMethod] = useState("COD");
    const [bankProof, setBankProof] = useState("");
    const [bankDetails, setBankDetails] = useState({
        name: "",
        bank: "",
        accNo: "",
        branch: "",
    });
    const [submitting, setSubmitting] = useState(false);
    const [msg, setMsg] = useState("");
    const user = JSON.parse(localStorage.getItem("user"));

    const handleBankDetailsChange = (e) => {
        const { name, value } = e.target;
        setBankDetails((prev) => ({ ...prev, [name]: value }));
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
                },
                {
                    headers: {
                        // Add auth token if needed
                    },
                }
            );
            setMsg("Payment submitted successfully!");
        } catch (err) {
            setMsg(err.response?.data?.error || "Payment failed");
        }
        setSubmitting(false);
    };

    if (!user)
        return (
            <div style={{ textAlign: "center", marginTop: 40 }}>
                Please login to proceed with payment.
            </div>
        );

    if (!items.length)
        return (
            <div style={{ textAlign: "center", marginTop: 40 }}>
                No items to pay for.
            </div>
        );

    return (
        <div
            style={{
                maxWidth: 500,
                margin: "40px auto",
                padding: 24,
                background: "#fff",
                borderRadius: 10,
            }}
        >
            <h2 style={{ textAlign: "center", marginBottom: 24 }}>Payment</h2>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: 18 }}>
                    <label>
                        <input
                            type="radio"
                            name="method"
                            value="COD"
                            checked={method === "COD"}
                            onChange={() => setMethod("COD")}
                            style={{ marginRight: 8 }}
                        />
                        Cash on Delivery (COD)
                    </label>
                    <br />
                    <label>
                        <input
                            type="radio"
                            name="method"
                            value="Bank"
                            checked={method === "Bank"}
                            onChange={() => setMethod("Bank")}
                            style={{ marginRight: 8 }}
                        />
                        Bank Deposit
                    </label>
                </div>
                <div style={{ marginBottom: 18 }}>
                    <b>Total Amount:</b> LKR {amount}
                </div>
                {method === "Bank" && (
                    <div
                        style={{
                            marginBottom: 18,
                            background: "#f5f5f5",
                            padding: 12,
                            borderRadius: 6,
                        }}
                    >
                        <b>Enter Your Bank Details:</b>
                        <div>
                            <input
                                type="text"
                                name="name"
                                value={bankDetails.name}
                                onChange={handleBankDetailsChange}
                                placeholder="Account Holder Name"
                                style={{
                                    width: "100%",
                                    marginTop: 6,
                                    marginBottom: 6,
                                    padding: 6,
                                    borderRadius: 4,
                                    border: "1px solid #ccc",
                                }}
                                required
                            />
                        </div>
                        <div>
                            <input
                                type="text"
                                name="bank"
                                value={bankDetails.bank}
                                onChange={handleBankDetailsChange}
                                placeholder="Bank Name"
                                style={{
                                    width: "100%",
                                    marginBottom: 6,
                                    padding: 6,
                                    borderRadius: 4,
                                    border: "1px solid #ccc",
                                }}
                                required
                            />
                        </div>
                        <div>
                            <input
                                type="text"
                                name="accNo"
                                value={bankDetails.accNo}
                                onChange={handleBankDetailsChange}
                                placeholder="Account Number"
                                style={{
                                    width: "100%",
                                    marginBottom: 6,
                                    padding: 6,
                                    borderRadius: 4,
                                    border: "1px solid #ccc",
                                }}
                                required
                            />
                        </div>
                        <div>
                            <input
                                type="text"
                                name="branch"
                                value={bankDetails.branch}
                                onChange={handleBankDetailsChange}
                                placeholder="Branch"
                                style={{
                                    width: "100%",
                                    marginBottom: 6,
                                    padding: 6,
                                    borderRadius: 4,
                                    border: "1px solid #ccc",
                                }}
                                required
                            />
                        </div>
                        <div style={{ marginTop: 10 }}>
                            <label>
                                Upload Deposit Slip (Image URL):
                                <br />
                                <input
                                    type="text"
                                    value={bankProof}
                                    onChange={(e) => setBankProof(e.target.value)}
                                    placeholder="Paste image URL here"
                                    style={{
                                        width: "100%",
                                        marginTop: 6,
                                        padding: 6,
                                        borderRadius: 4,
                                        border: "1px solid #ccc",
                                    }}
                                    required
                                />
                            </label>
                            {bankProof && (
                                <img
                                    src={bankProof}
                                    alt="Proof"
                                    style={{
                                        width: 120,
                                        marginTop: 8,
                                        borderRadius: 6,
                                        border: "1px solid #eee",
                                    }}
                                />
                            )}
                        </div>
                    </div>
                )}
                {msg && (
                    <div
                        style={{
                            color: msg.includes("success") ? "green" : "red",
                            marginBottom: 12,
                        }}
                    >
                        {msg}
                    </div>
                )}
                <button
                    type="submit"
                    disabled={
                        submitting ||
                        (method === "Bank" &&
                            (!bankProof ||
                                !bankDetails.name ||
                                !bankDetails.bank ||
                                !bankDetails.accNo ||
                                !bankDetails.branch))
                    }
                    style={{
                        background: "#388e3c",
                        color: "#fff",
                        padding: "10px 0",
                        border: "none",
                        borderRadius: 8,
                        fontWeight: 600,
                        width: "100%",
                        fontSize: 16,
                        cursor: submitting ? "not-allowed" : "pointer",
                        opacity: submitting ? 0.7 : 1,
                    }}
                >
                    {submitting ? "Processing..." : "Submit Payment"}
                </button>
            </form>
        </div>
    );
};

export default Payment;
