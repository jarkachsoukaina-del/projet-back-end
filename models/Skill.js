const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  level: { type: String, enum: ["beginner", "intermediate", "advanced"], required: true },
  category: { type: String, required: true },
  image: { type: String }
});

module.exports = mongoose.model("Skill", skillSchema);
