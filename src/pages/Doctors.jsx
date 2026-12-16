
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Doctors.css";

function Doctors() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
 fetch("https://wecare-backend-8aw2.onrender.com/api/doctors")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch doctors");
        }
        return response.json();
      })
      .then((data) => {
        setDoctors(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching doctors:", error);
        setError("Unable to load doctors. Please try again.");
        setLoading(false);
      });
  }, []);

  const filteredDoctors = doctors.filter((doctor) =>
    `${doctor.name} ${doctor.specialization}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (loading) {
    return <p>Loading doctors...</p>;
  }

  if (error) {
    return <p className="no-doctors">{error}</p>;
  }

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

            <p>
              Experience: {doctor.experienceYears} years
            </p>

            <p>
              Consultation Fee: ₹{doctor.consultationFee}
            </p>

            <p>
              Available: {doctor.availableDays}
            </p>

            <button
              onClick={() => navigate(`/doctor/${doctor.id}`)}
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
