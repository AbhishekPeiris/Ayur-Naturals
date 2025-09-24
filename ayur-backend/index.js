import express from 'express';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';   // <-- add this
import userRouter from './routes/userRouter.js';
import inventoryRouter from './routes/inventoryRouter.js';
import financialRouter from './routes/financialRouter.js';

dotenv.config();
const app = express();

// Enable CORS for your frontend
app.use(cors({
    origin: "http://localhost:5173",  // your frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

// Middleware
app.use(bodyParser.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URL, {})
const connection = mongoose.connection;
connection.once("open", () => {
    console.log("Database Connected");
});

// Routes
app.use("/api/users", userRouter);
app.use("/api/inventory", inventoryRouter);
app.use("/api/financial", financialRouter);

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});
