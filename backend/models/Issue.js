import mongoose from "mongoose";

const issueSchema = new mongoose.Schema({
  complaintId: { type: String, unique: true, index: true },
  title: { type: String, required: true, trim: true },
  category: { type: String, required: true },
  description: { type: String, required: true },
  location: { type: String, required: true },
  imageUrl: { type: String, default: "" },
  status: { type: String, enum: ["Pending", "Verified", "In Progress", "Resolved"], default: "Pending" },
  department: { type: String, default: "Unassigned" },
  reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

issueSchema.pre("validate", function(next) {
  if (!this.complaintId) {
    this.complaintId = `CT-${Date.now().toString().slice(-8)}-${Math.floor(Math.random() * 900 + 100)}`;
  }
  next();
});

export default mongoose.model("Issue", issueSchema);
