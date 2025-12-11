import { Schema, model, Types } from "mongoose";

const projectSchema = new Schema({
  name: { type: String, required: true },
  description: String,

  startDate: { type: Date, required: true },
  endDate:   { type: Date, required: true },

  owner:   { type: Types.ObjectId, ref: "User", required: true },
  members: [{ type: Types.ObjectId, ref: "User" }]
});

export default model("Project", projectSchema);
