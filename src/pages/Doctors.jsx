
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Doctors.css";
import API_BASE_URL from "../config";

const response = await fetch(
  `${API_BASE_URL}/api/doctors`
);
// Deployed Spring Boot API
const API_URL =
  "https://wecare-backend-8aw2.onrender.com/api/doctors";

function Doctors() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch doctors from backend
  const fetchDoctors = async (signal) => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL, {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
        signal,
      });

      if (!response.ok) {
        throw new Error(
          `Server error: ${response.status} ${response.statusText}`
        );
      }

      const data = await response.json();

      // Validate API response
      if (!Array.isArray(data)) {
        throw new Error("Invalid doctor data received from server.");
      }

      console.log("Doctors fetched successfully:", data);

      setDoctors(data);
    } catch (err) {
      if (err.name === "AbortError") {
        return;
      }

      console.error("Doctor API Error:", err);

      setError(
        err.message === "Failed to fetch"
          ? "Unable to connect to the server. Check your internet connection or backend CORS settings."
          : err.message || "Unable to load doctors."
      );
    } finally {
      if (!signal.aborted) {
        setLoading(false);
      }
    }
  };

  // Load doctors when page opens
  useEffect(() => {
    const controller = new AbortController();

    fetchDoctors(controller.signal);

    return () => {
      controller.abort();
    };
  }, []);

  // Search doctors
  const filteredDoctors = doctors.filter((doctor) => {
    const searchText = search.toLowerCase();

    return (
      (doctor.name || "").toLowerCase().includes(searchText) ||
      (doctor.specialization || "")
        .toLowerCase()
        .includes(searchText)
    );
  });

  // Loading screen
  if (loading) {
    return (
      <div className="doctors-page">
        <div className="loading-container">
          <h2>Loading doctors...</h2>
          <p>Please wait while we fetch doctor details.</p>
        </div>
      </div>
    );
  }

  // Error screen
  if (error) {
    return (
      <div className="doctors-page">
        <div className="error-container">
          <h2>Unable to Load Doctors</h2>
          <p>{error}</p>

          <button
            onClick={() => {
              const controller = new AbortController();
              fetchDoctors(controller.signal);
            }}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Doctors page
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
              <strong>Experience:</strong>{" "}
              {doctor.experienceYears ?? "N/A"} years
            </p>

            <p>
              <strong>Consultation Fee:</strong>{" "}
              {doctor.consultationFee != null
                ? `₹${doctor.consultationFee}`
                : "Not specified"}
            </p>

            <p>
              <strong>Available:</strong>{" "}
              {doctor.availableDays || "Not specified"}
            </p>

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
        <div className="no-doctors">
          <h3>No doctors found.</h3>
          <p>Try searching with another name or specialization.</p>
        </div>
      )}
    </div>
  );
}

export default Doctors;
