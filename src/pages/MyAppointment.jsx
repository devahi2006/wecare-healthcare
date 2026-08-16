import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MyAppointment.css";

function MyAppointment() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [appointment, setAppointment] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (!savedUser) {
      navigate("/login");
      return;
    }

    const loggedUser = JSON.parse(savedUser);

    setUser(loggedUser);

    // Current appointment
    const savedAppointment =
      localStorage.getItem("appointment");

    if (savedAppointment) {
      try {
        const current = JSON.parse(savedAppointment);

        if (
          current.email === loggedUser.email
        ) {
          setAppointment(current);
        }
      } catch {
        console.log("Invalid appointment data");
      }
    }

    // Appointment history
    const savedHistory = JSON.parse(
      localStorage.getItem("appointmentHistory") || "[]"
    );

    const userHistory = savedHistory.filter(
      (item) =>
        item.email === loggedUser.email
    );

    setHistory(userHistory);
  }, [navigate]);

  const cancelAppointment = () => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmCancel) {
      return;
    }

    localStorage.removeItem("appointment");

    setAppointment(null);

    alert("Appointment cancelled successfully.");
  };

  if (!user) {
    return null;
  }

  return (
    <div className="my-appointment-page">
      <div className="my-appointment-box">
        <h1>My Appointment</h1>

        {/* UPCOMING */}
        <section>
          <h2>Upcoming Appointment</h2>

          {appointment ? (
            <div className="appointment-card">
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

              <p className="confirmed">
                <strong>Status:</strong>{" "}
                Confirmed
              </p>

              <button
                className="cancel-button"
                onClick={cancelAppointment}
              >
                Cancel Appointment
              </button>
            </div>
          ) : (
            <div className="no-appointment">
              <p>
                You don't have an upcoming appointment.
              </p>

              <button
                onClick={() =>
                  navigate("/doctors")
                }
              >
                Book Appointment
              </button>
            </div>
          )}
        </section>

        {/* HISTORY */}
        <section className="history-section">
          <h2>Appointment History</h2>

          {history.length === 0 ? (
            <p>No appointment history found.</p>
          ) : (
            <div>
              {history.map((item, index) => (
                <div
                  className="history-card"
                  key={index}
                >
                  <p>
                    <strong>Doctor:</strong>{" "}
                    {item.doctor}
                  </p>

                  <p>
                    <strong>Date:</strong>{" "}
                    {item.date}
                  </p>

                  <p>
                    <strong>Time:</strong>{" "}
                    {item.time}
                  </p>

                  <p>
                    <strong>Status:</strong>{" "}
                    {item.status || "Confirmed"}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default MyAppointment;