import express from "express";
import {
    addProduct,
    updateProduct,
    deleteProduct,
    listProducts,
    getProduct,
    updateStock,
    lowStockAlert,
    inventoryReport
} from "../controllers/inventoryController.js";

const router = express.Router();

// Admin routes
router.post("/", addProduct); // Add product
router.put("/:id", updateProduct); // Edit product
router.delete("/:id", deleteProduct); // Delete product
router.get("/low-stock", lowStockAlert); // Low stock alert
router.get("/report", inventoryReport); // Inventory report

// User routes
router.get("/", listProducts); // List products (with optional category)
router.get("/:id", getProduct); // Get single product
router.patch("/:id/stock", updateStock); // Update stock (after order)

export default router;
