const express = require("express");
const Appointment = require("../models/Appointment");
const router = express.Router();

router.post("/book", async (req, res) => {
  await Appointment.create(req.body);
  res.json({ msg: "Appointment Booked" });
});

module.exports = router;
