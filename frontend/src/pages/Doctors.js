import { useEffect, useState } from "react";
import API from "../services/api";

function Doctors() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    API.get("/auth/users?role=doctor")
      .then(res => setDoctors(res.data));
  }, []);

  return (
    <>
      <h2>Doctors List</h2>
      {doctors.map(doc => (
        <p key={doc._id}>{doc.name}</p>
      ))}
    </>
  );
}

export default Doctors;
