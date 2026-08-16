import { useState } from "react";
import { useNavigate } from "react-router-dom";
import doctors from "../data/doctors";
import "./Doctors.css";

function Doctors() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const filteredDoctors = doctors.filter((doctor) =>
    `${doctor.name} ${doctor.specialization}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="doctors-page">
      <div className="doctors-header">
        <h1>Find a Doctor 👨‍⚕️</h1>

        <p>
          Find experienced doctors based on their specialization.
        </p>

        <input
          type="text"
          placeholder="Search by doctor or specialization..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="doctor-grid">
        {filteredDoctors.map((doctor) => (
          <div className="doctor-card" key={doctor.id}>
            <div className="doctor-icon">👨‍⚕️</div>

            <h2>{doctor.name}</h2>

            <h3>{doctor.specialization}</h3>

            <p>{doctor.experience}</p>

            <button
              onClick={() =>
                navigate(`/doctor/${doctor.id}`)
              }
            >
              View Profile
            </button>
          </div>
        ))}
      </div>

      {filteredDoctors.length === 0 && (
        <p className="no-doctors">
          No doctors found.
        </p>
      )}
    </div>
  );
}

export default Doctors;