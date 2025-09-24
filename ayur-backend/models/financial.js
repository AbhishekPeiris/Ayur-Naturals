import mongoose from "mongoose";

const financialSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: ["product", "therapy"], required: true },
    items: [{ type: Object }], // product/therapy details
    amount: { type: Number, required: true },
    paymentMethod: { type: String, enum: ["COD", "Bank"], required: true },
    bankProof: String, // image url or file path
    bankDetails: {
      name: String,
      bank: String,
      accNo: String,
      branch: String,
    },
    status: {
      type: String,
      enum: ["pending", "verified", "rejected"],
      default: "pending",
    },
    verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    verifiedAt: Date,
  },
  { timestamps: true }
);

export default mongoose.model("Financial", financialSchema);
