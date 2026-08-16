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

  const [booked, setBooked] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (!savedUser) {
      navigate("/login");
      return;
    }

    const user = JSON.parse(savedUser);

    const savedAppointment =
      localStorage.getItem("appointment");

    if (savedAppointment) {
      try {
        const data = JSON.parse(savedAppointment);

        if (data.email === user.email) {
          setAppointment(data);
          setBooked(true);
        } else {
          setAppointment({
            name: user.name,
            email: user.email,
            doctor: "",
            date: "",
            time: "",
          });
        }
      } catch (error) {
        localStorage.removeItem("appointment");
      }
    } else {
      setAppointment({
        name: user.name,
        email: user.email,
        doctor: "",
        date: "",
        time: "",
      });
    }
  }, [navigate]);

  const handleChange = (e) => {
    setAppointment({
      ...appointment,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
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

    localStorage.setItem(
      "appointment",
      JSON.stringify(appointment)
    );

    setBooked(true);

    alert("Appointment booked successfully!");
  };

  const cancelAppointment = () => {
    localStorage.removeItem("appointment");
    setBooked(false);

    setAppointment({
      ...appointment,
      doctor: "",
      date: "",
      time: "",
    });

    alert("Appointment cancelled successfully.");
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
          <h1>✅ Appointment Confirmed</h1>

          <p>
            <strong>Patient:</strong>{" "}
            {appointment.name}
          </p>

          <p>
            <strong>Email:</strong>{" "}
            {appointment.email}
          </p>

          <p>
            <strong>Doctor:</strong>{" "}
            {appointment.doctor}
          </p>

          <p>
            <strong>Date:</strong>{" "}
            {appointment.date}
          </p>

          <p>
            <strong>Time:</strong>{" "}
            {appointment.time}
          </p>

          <button
            className="cancel-button"
            onClick={cancelAppointment}
          >
            Cancel Appointment
          </button>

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
        <h1>📅 Book Appointment</h1>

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
          >
            <option value="">Select Doctor</option>

            <option value="Dr. Anitha - Cardiologist">
              Dr. Anitha - Cardiologist
            </option>

            <option value="Dr. Rahul - Dermatologist">
              Dr. Rahul - Dermatologist
            </option>

            <option value="Dr. Priya - Pediatrician">
              Dr. Priya - Pediatrician
            </option>
          </select>

          <label>Appointment Date</label>

          <input
            type="date"
            name="date"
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

          <button type="submit">
            Book Appointment
          </button>
        </form>
      </div>
    </div>
  );
}

export default Appointment;