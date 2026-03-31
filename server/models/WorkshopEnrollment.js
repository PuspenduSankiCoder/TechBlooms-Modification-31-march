const mongoose = require("mongoose");

const workshopEnrollmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    workshop: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("WorkshopEnrollment", workshopEnrollmentSchema);

