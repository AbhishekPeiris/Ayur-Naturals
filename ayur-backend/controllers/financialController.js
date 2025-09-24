import Financial from "../models/financial.js";

// Create payment (order/booking)
export const createPayment = async (req, res) => {
    try {
        const payment = new Financial({ ...req.body, user: req.user._id });
        await payment.save();
        res.status(201).json(payment);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Upload bank proof (image url)
export const uploadProof = async (req, res) => {
    try {
        const { id } = req.params;
        const { bankProof } = req.body;
        const payment = await Financial.findByIdAndUpdate(
            id,
            { bankProof, status: "pending" },
            { new: true }
        );
        if (!payment) return res.status(404).json({ error: "Payment not found" });
        res.json(payment);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Admin: verify/reject payment
export const verifyPayment = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body; // "verified" or "rejected"
        const payment = await Financial.findByIdAndUpdate(
            id,
            {
                status,
                verifiedBy: req.user._id,
                verifiedAt: new Date(),
            },
            { new: true }
        );
        if (!payment) return res.status(404).json({ error: "Payment not found" });
        res.json(payment);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Get payment history (user or admin)
export const paymentHistory = async (req, res) => {
    try {
        const filter = req.user.role === "admin" ? {} : { user: req.user._id };
        const payments = await Financial.find(filter).sort({ createdAt: -1 });
        res.json(payments);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Financial report (admin)
export const financialReport = async (req, res) => {
    try {
        const payments = await Financial.find({ status: "verified" });
        const totalAmount = payments.reduce((sum, p) => sum + p.amount, 0);
        res.json({ totalTransactions: payments.length, totalAmount, payments });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
