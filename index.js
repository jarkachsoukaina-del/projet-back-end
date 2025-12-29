const express = require("express");
const mongoose = require("mongoose");
const Skill = require("./models/Skill");

const app = express();
app.use(express.json());

/* 🟢 Create Skill */
app.post("/api/skills", async (req, res) => {
  try {
    const skill = new Skill(req.body);
    await skill.save();
    res.status(201).json(skill);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

/* 🔵 Get All Skills */
app.get("/api/skills", async (req, res) => {
  const skills = await Skill.find();
  res.json(skills);
});

/* 🟡 Get Skill by ID */
app.get("/api/skills/:id", async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);
    if (!skill) return res.status(404).json({ message: "Skill not found" });
    res.json(skill);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

/* 🟠 Update Skill */
app.put("/api/skills/:id", async (req, res) => {
  try {
    const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!skill) return res.status(404).json({ message: "Skill not found" });
    res.json(skill);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

/* 🔴 Delete Skill */
app.delete("/api/skills/:id", async (req, res) => {
  try {
    const skill = await Skill.findByIdAndDelete(req.params.id);
    if (!skill) return res.status(404).json({ message: "Skill not found" });
    res.json({ message: "Skill deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

/* database connection */
mongoose.connect("mongodb://127.0.0.1:27017/skillsDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

/* server */
app.listen(3000, () => console.log("Server running on port 3000"));


