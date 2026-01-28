const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
/* AA */
const router = express.Router();

router.post("/register", async (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password || !role)
    return res.status(400).json({ msg: "All fields required" });

  const hashed = await bcrypt.hash(password, 10);
  await User.create({ name, email, password: hashed, role });
  res.json({ msg: "Registered" });
});

router.post("/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) return res.status(400).json({ msg: "User not found" });

  const match = await bcrypt.compare(req.body.password, user.password);
  if (!match) return res.status(400).json({ msg: "Wrong password" });

  const token = jwt.sign({ id: user._id }, "secret");
  res.json({ token });
});

router.get("/doctors", async (req, res) => {
  const doctors = await User.find({ role: "doctor" });
  res.json(doctors);
});

router.delete("/doctor/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ msg: "Doctor Deleted" });
});

module.exports = router;
