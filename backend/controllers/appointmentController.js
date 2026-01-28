const Appointment = require("../models/Appointment");

// Book Appointment
exports.bookAppointment = async (req, res) => {
  const { doctorId, date, time } = req.body;

  const appointment = new Appointment({
    patient: req.user.id,
    doctor: doctorId,
    date,
    time
  });

  await appointment.save();
  res.json({ message: "Appointment Booked" });
};

// Cancel Appointment
exports.cancelAppointment = async (req, res) => {
  await Appointment.findByIdAndDelete(req.params.id);
  res.json({ message: "Appointment Cancelled" });
};

// Get Appointments
exports.getAppointments = async (req, res) => {
  const appointments = await Appointment.find()
    .populate("patient", "name")
    .populate("doctor", "name");

  res.json(appointments);
};
