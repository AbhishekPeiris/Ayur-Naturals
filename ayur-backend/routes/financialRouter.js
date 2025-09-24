import express from "express";
import {
    createPayment,
    uploadProof,
    verifyPayment,
    paymentHistory,
    financialReport,
} from "../controllers/financialController.js";
// import auth middleware as needed

const router = express.Router();

// User: create payment/order/booking
router.post("/", /*auth,*/ createPayment);

// User: upload bank deposit proof
router.patch("/:id/proof", /*auth,*/ uploadProof);

// Admin: verify/reject payment
router.patch("/:id/verify", /*adminAuth,*/ verifyPayment);

// User/Admin: view payment history
router.get("/history", /*auth,*/ paymentHistory);

// Admin: financial report
router.get("/report", /*adminAuth,*/ financialReport);

export default router;
