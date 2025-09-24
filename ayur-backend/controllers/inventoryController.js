import Inventory from "../models/inventory.js";

// Add new product
export const addProduct = async (req, res) => {
    try {
        const product = new Inventory(req.body);
        await product.save();
        res.status(201).json(product);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Edit product
export const updateProduct = async (req, res) => {
    try {
        const product = await Inventory.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!product) return res.status(404).json({ error: "Product not found" });
        res.json(product);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Delete product
export const deleteProduct = async (req, res) => {
    try {
        const product = await Inventory.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ error: "Product not found" });
        res.json({ message: "Product deleted" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// List products (with optional category filter)
export const listProducts = async (req, res) => {
    try {
        const filter = {};
        if (req.query.category) filter.category = req.query.category;
        filter.visible = true;
        const products = await Inventory.find(filter);
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get single product
export const getProduct = async (req, res) => {
    try {
        const product = await Inventory.findById(req.params.id);
        if (!product || !product.visible) return res.status(404).json({ error: "Product not found" });
        res.json(product);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Update stock (e.g., after order)
export const updateStock = async (req, res) => {
    try {
        const { id } = req.params;
        const { quantity } = req.body;
        const product = await Inventory.findById(id);
        if (!product) return res.status(404).json({ error: "Product not found" });
        if (product.stock < quantity) return res.status(400).json({ error: "Insufficient stock" });
        product.stock -= quantity;
        await product.save();
        res.json(product);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Low stock alert (admin)
export const lowStockAlert = async (req, res) => {
    try {
        const threshold = Number(req.query.threshold) || 5;
        const lowStockItems = await Inventory.find({ stock: { $lte: threshold } });
        res.json(lowStockItems);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Inventory report (admin)
export const inventoryReport = async (req, res) => {
    try {
        const products = await Inventory.find();
        const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
        const totalProducts = products.length;
        res.json({ totalProducts, totalStock, products });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
