import { useEffect, useState } from "react";
import API from "../services/api";

export default function Dashboard() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    API.get("/doctors").then(res => setDoctors(res.data));
  }, []);

  const del = (id) => {
    API.delete(`/doctor/${id}`);
    setDoctors(doctors.filter(d => d._id !== id));
  };

  return (
    <>
      <h2>Doctors</h2>
      {doctors.map(d => (
        <div key={d._id}>
          {d.name}
          <button onClick={() => del(d._id)}>Delete</button>
        </div>
      ))}
    </>
  );
}
