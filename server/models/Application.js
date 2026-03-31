const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    domain: { type: String, enum: ["Hardware", "Software"], required: true },
    track: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);

