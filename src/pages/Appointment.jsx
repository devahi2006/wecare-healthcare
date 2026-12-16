
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Appointment.css";

function Appointment() {
  const navigate = useNavigate();

  const [appointment, setAppointment] = useState({
    name: "",
    email: "",
    doctor: "",
    date: "",
    time: "",
  });

  const [doctors, setDoctors] = useState([]);
  const [loadingDoctors, setLoadingDoctors] = useState(true);
  const [error, setError] = useState("");
  const [booked, setBooked] = useState(false);

  // Check logged-in user
  useEffect(() => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    alert("Please login to book an appointment.");
    navigate("/login");
    return;
  }

  setAppointment((prev) => ({
    ...prev,
    name: user.name || "",
    email: user.email || "",
  }));
}, [navigate]);

  // Fetch doctors from Spring Boot
  useEffect(() => {
    fetch("http://https://wecare-backend-8aw2.onrender.com/api/doctors")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch doctors");
        }
        return response.json();
      })
      .then((data) => {
        setDoctors(data);
        setError("");
      })
      .catch((error) => {
        console.error("Error fetching doctors:", error);
        setError("Unable to load doctors.");
      })
      .finally(() => {
        setLoadingDoctors(false);
      });
  }, []);

  const handleChange = (e) => {
    setAppointment({
      ...appointment,
      [e.target.name]: e.target.value,
    });
  };

  
const handleSubmit = async (e) => {
  e.preventDefault();

  if (
    !appointment.name ||
    !appointment.email ||
    !appointment.doctor ||
    !appointment.date ||
    !appointment.time
  ) {
    alert("Please fill all fields.");
    return;
  }

  const bookingData = {
    patientName: appointment.name,
    email: appointment.email,
    doctor: {
      id: Number(appointment.doctor)
    },
    appointmentDate: appointment.date,
    appointmentTime: appointment.time + ":00"
  };

  try {
    const response = await fetch(
      "http://https://wecare-backend-8aw2.onrender.com/api/appointments",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(bookingData)
      }
    );

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(errorData || "Booking failed");
    }

    const savedAppointment = await response.json();

    console.log("Appointment saved:", savedAppointment);

    setBooked(true);

    alert("Appointment booked successfully!");

  } catch (error) {
    console.error("Booking error:", error);
    alert("Unable to book appointment: " + error.message);
  }
};

  const bookAnother = () => {
    setBooked(false);

    setAppointment({
      ...appointment,
      doctor: "",
      date: "",
      time: "",
    });
  };

  if (booked) {
    return (
      <div className="appointment-page">
        <div className="confirmation-box">
          <h1>Appointment Confirmed</h1>
          <p>Patient: {appointment.name}</p>
          <p>Email: {appointment.email}</p>
          <p>
            Doctor: {
              doctors.find(
                (d) => String(d.id) === appointment.doctor
              )?.name
            }
          </p>
          <p>Date: {appointment.date}</p>
          <p>Time: {appointment.time}</p>

          <button
            className="another-button"
            onClick={bookAnother}
          >
            Book Another Appointment
          </button>

          <button
            className="my-appointment-button"
            onClick={() => navigate("/my-appointment")}
          >
            View My Appointment
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="appointment-page">
      <div className="appointment-box">
        <h1>Book Appointment</h1>

        <p className="appointment-subtitle">
          Book an appointment for {appointment.name}.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Patient Name</label>
          <input
            type="text"
            name="name"
            value={appointment.name}
            onChange={handleChange}
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={appointment.email}
            readOnly
          />

          <label>Doctor</label>
          <select
            name="doctor"
            value={appointment.doctor}
            onChange={handleChange}
            disabled={loadingDoctors || !!error}
          >
            <option value="">
              {loadingDoctors
                ? "Loading doctors..."
                : "Select Doctor"}
            </option>

            {doctors.map((doctor) => (
              <option
                key={doctor.id}
                value={String(doctor.id)}
              >
                {doctor.name} - {doctor.specialization}
              </option>
            ))}
          </select>

          {error && <p className="no-doctors">{error}</p>}

          <label>Appointment Date</label>
          <input
            type="date"
            name="date"
            min={new Date().toISOString().split("T")[0]}
            value={appointment.date}
            onChange={handleChange}
          />

          <label>Appointment Time</label>
          <input
            type="time"
            name="time"
            value={appointment.time}
            onChange={handleChange}
          />

          <button type="submit" disabled={loadingDoctors || !!error}>
            Continue Booking
          </button>
        </form>
      </div>
    </div>
  );
}

export default Appointment;
