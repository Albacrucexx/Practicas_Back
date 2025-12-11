import { Schema, model, Types } from "mongoose";

const taskSchema = new Schema({
  title: { type: String, required: true },

  projectId: { type: Types.ObjectId, ref: "Project", required: true },
  assignedTo: { type: Types.ObjectId, ref: "User" },

  status: {
    type: String,
    enum: ["PENDING", "IN_PROGRESS", "COMPLETED"],
    default: "PENDING"
  },

  priority: {
    type: String,
    enum: ["LOW", "MEDIUM", "HIGH"],
    default: "LOW"
  },

  dueDate: Date
});

export default model("Task", taskSchema);
