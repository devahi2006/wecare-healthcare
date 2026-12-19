
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./DoctorDetails.css";

const API_URL =
  "https://wecare-backend-8aw2.onrender.com/api/doctors";

function DoctorDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchDoctor = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL, {
          headers: {
            Accept: "application/json",
          },
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to fetch doctors.");
        }

        const data = await response.json();

        const selectedDoctor = data.find(
          (item) => String(item.id) === String(id)
        );

        if (!selectedDoctor) {
          throw new Error("Doctor not found.");
        }

        setDoctor(selectedDoctor);

      } catch (err) {
        if (err.name === "AbortError") return;

        console.error("Doctor details error:", err);
        setError(err.message);

      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchDoctor();

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <div className="doctor-details-page">
        <div className="doctor-details-box">
          <h2>Loading doctor details...</h2>
        </div>
      </div>
    );
  }

  if (error || !doctor) {
    return (
      <div className="doctor-details-page">
        <div className="doctor-details-box">
          <h1>{error || "Doctor Not Found"}</h1>

          <button onClick={() => navigate("/doctors")}>
            Back to Doctors
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="doctor-details-page">
      <div className="doctor-details-box">

        <div className="doctor-large-icon">
          👨‍⚕️
        </div>

        <h1>{doctor.name}</h1>

        <h2>{doctor.specialization}</h2>

        <div className="details-item">
          <strong>Experience</strong>
          <span>
            {doctor.experienceYears ?? "N/A"} years
          </span>
        </div>

        <div className="details-item">
          <strong>Available Days</strong>
          <span>
            {doctor.availableDays || "Not specified"}
          </span>
        </div>

        <div className="details-item">
          <strong>Consultation Fee</strong>
          <span>
            {doctor.consultationFee != null
              ? `₹${doctor.consultationFee}`
              : "Not specified"}
          </span>
        </div>

        <button
  className="book-doctor-button"
  onClick={() =>
    navigate(
      `/login?redirect=${encodeURIComponent(
        `/appointment?doctor=${doctor.id}`
      )}`
    )
  }
>
  Book Appointment
</button>

        <button
          onClick={() => navigate("/doctors")}
        >
          Back to Doctors
        </button>

      </div>
    </div>
  );
}

export default DoctorDetails;
