
import { useEffect, useState } from "react";
import {
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import "./Appointment.css";

const API_URL =
  "https://wecare-backend-8aw2.onrender.com/api";

function Appointment() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const selectedDoctorId = searchParams.get("doctor");

  const [doctors, setDoctors] = useState([]);
  const [patientName, setPatientName] = useState("");
  const [email, setEmail] = useState("");
  const [doctorId, setDoctorId] = useState(
    selectedDoctorId || ""
  );
  const [appointmentDate, setAppointmentDate] =
    useState("");
  const [appointmentTime, setAppointmentTime] =
    useState("");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Today's date in local time
  const today = new Date();
  const minDate =
    `${today.getFullYear()}-${String(
      today.getMonth() + 1
    ).padStart(2, "0")}-${String(
      today.getDate()
    ).padStart(2, "0")}`;

  // Check authentication and load user
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      const redirect = `/appointment${window.location.search}`;

      navigate(
        `/login?redirect=${encodeURIComponent(redirect)}`,
        { replace: true }
      );
      return;
    }

    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    setPatientName(user.name || "");
    setEmail(user.email || "");

    // Fetch doctors
    const fetchDoctors = async () => {
      try {
        const response = await fetch(
          `${API_URL}/doctors`
        );

        if (!response.ok) {
          throw new Error("Unable to load doctors.");
        }

        const data = await response.json();

        setDoctors(data);

        if (selectedDoctorId) {
          const exists = data.some(
            (doctor) =>
              String(doctor.id) ===
              String(selectedDoctorId)
          );

          if (!exists) {
            setError("Selected doctor not found.");
          }
        }
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, [navigate, selectedDoctorId]);

  // Submit appointment
  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      navigate(
        `/login?redirect=${encodeURIComponent(
          `/appointment?doctor=${doctorId}`
        )}`
      );
      return;
    }

    if (
      !patientName ||
      !email ||
      !doctorId ||
      !appointmentDate ||
      !appointmentTime
    ) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const response = await fetch(
        `${API_URL}/appointments`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            patientName,
            email,
            doctor: {
              id: Number(doctorId),
            },
            appointmentDate,
            appointmentTime,
          }),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message ||
          data.error ||
          `Booking failed: ${response.status}`
        );
      }

      alert("Appointment booked successfully!");

      navigate("/my-appointment");

    } catch (err) {
      console.error("Appointment error:", err);
      setError(
        err.message || "Unable to book appointment."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="appointment-page">
        <h2>Loading appointment details...</h2>
      </div>
    );
  }

  return (
    <div className="appointment-page">
      <div className="appointment-container">
        <h1>Book Your Appointment</h1>

        <p>Schedule your consultation with our doctors.</p>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <label>Patient Name</label>

          <input
            type="text"
            value={patientName}
            onChange={(e) =>
              setPatientName(e.target.value)
            }
            required
          />

          <label>Email</label>

          <input
            type="email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
          />

          <label>Select Doctor</label>

          <select
            value={doctorId}
            onChange={(e) =>
              setDoctorId(e.target.value)
            }
            required
          >
            <option value="">Choose a doctor</option>

            {doctors.map((doctor) => (
              <option
                key={doctor.id}
                value={doctor.id}
              >
                {doctor.name} - {doctor.specialization}
              </option>
            ))}
          </select>

          <label>Appointment Date</label>

          <input
            type="date"
            min={minDate}
            value={appointmentDate}
            onChange={(e) =>
              setAppointmentDate(e.target.value)
            }
            required
          />

          <label>Appointment Time</label>

          <input
            type="time"
            value={appointmentTime}
            onChange={(e) =>
              setAppointmentTime(e.target.value)
            }
            required
          />

          <button
            type="submit"
            disabled={submitting || doctors.length === 0}
          >
            {submitting
              ? "Booking..."
              : "Confirm Appointment"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Appointment;
