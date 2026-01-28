import API from "../services/api";

export default function Appointment() {
  const book = async () => {
    await API.post("/appointment/book", {
      patient: "PATIENT_ID",
      doctor: "DOCTOR_ID",
      date: "2026-02-01",
      time: "10AM"
    });
    alert("Booked");
  };

  return <button onClick={book}>Book Appointment</button>;
}
