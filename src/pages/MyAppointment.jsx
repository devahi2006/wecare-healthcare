
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MyAppointment.css";

const API_URL = "https://wecare-backend-8aw2.onrender.com";

function MyAppointment() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Get JWT token
  const getAuthHeaders = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      throw new Error("Your session has expired. Please login again.");
    }

    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    };
  };

  // Fetch appointments
  const fetchAppointments = async (email) => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/api/appointments/user/${encodeURIComponent(email)}`,
        {
          method: "GET",
          headers: getAuthHeaders()
        }
      );

      if (response.status === 401 || response.status === 403) {
        throw new Error("Authentication failed. Please login again.");
      }

      if (!response.ok) {
        throw new Error("Failed to load appointments.");
      }

      const data = await response.json();
      setAppointments(data);

    } catch (error) {
      console.error("Error fetching appointments:", error);
      setError(error.message);

    } finally {
      setLoading(false);
    }
  };

  // Check login
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (!savedUser || !token) {
      navigate("/login");
      return;
    }

    try {
      const loggedUser = JSON.parse(savedUser);

      if (!loggedUser.email) {
        navigate("/login");
        return;
      }

      setUser(loggedUser);
      fetchAppointments(loggedUser.email);

    } catch (error) {
      console.error("Invalid user data:", error);
      navigate("/login");
    }
  }, [navigate]);

  // Separate appointments
  const upcomingAppointments = appointments.filter(
    (item) => item.status !== "CANCELLED"
  );

  const history = appointments.filter(
    (item) => item.status === "CANCELLED"
  );

  // Cancel appointment
  const cancelAppointment = async (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmCancel) return;

    try {
      const response = await fetch(
        `${API_URL}/api/appointments/${id}/cancel`,
        {
          method: "PUT",
          headers: getAuthHeaders()
        }
      );

      if (response.status === 401 || response.status === 403) {
        throw new Error("Authentication failed. Please login again.");
      }

      if (!response.ok) {
        throw new Error("Unable to cancel appointment.");
      }

      alert("Appointment cancelled successfully!");

      await fetchAppointments(user.email);

    } catch (error) {
      console.error("Cancellation error:", error);
      alert(error.message);
    }
  };

  if (!user) {
    return null;
  }

  if (loading) {
    return (
      <div className="my-appointment-page">
        <p>Loading your appointments...</p>
      </div>
    );
  }

  return (
    <div className="my-appointment-page">
      <div className="my-appointment-box">

        <h1>My Appointment</h1>

        {error && (
          <p className="no-appointment">
            {error}
          </p>
        )}

        {/* UPCOMING APPOINTMENTS */}
        <section>
          <h2>Upcoming Appointment</h2>

          {upcomingAppointments.length > 0 ? (
            upcomingAppointments.map((item) => (
              <div
                className="appointment-card"
                key={item.id}
              >
                <p>
                  <strong>Patient:</strong>{" "}
                  {item.patientName}
                </p>

                <p>
                  <strong>Email:</strong>{" "}
                  {item.email}
                </p>

                <p>
                  <strong>Doctor:</strong>{" "}
                  {item.doctor?.name || "Doctor"}
                </p>

                <p>
                  <strong>Date:</strong>{" "}
                  {item.appointmentDate}
                </p>

                <p>
                  <strong>Time:</strong>{" "}
                  {item.appointmentTime?.slice(0, 5)}
                </p>

                <p className="confirmed">
                  <strong>Status:</strong>{" "}
                  {item.status}
                </p>

                <button
                  className="cancel-button"
                  onClick={() => cancelAppointment(item.id)}
                  disabled={item.status === "CANCELLED"}
                >
                  Cancel Appointment
                </button>
              </div>
            ))
          ) : (
            <div className="no-appointment">
              <p>
                You don't have an upcoming appointment.
              </p>

              <button onClick={() => navigate("/doctors")}>
                Book Appointment
              </button>
            </div>
          )}
        </section>

        {/* APPOINTMENT HISTORY */}
        <section className="history-section">
          <h2>Appointment History</h2>

          {history.length === 0 ? (
            <p>No appointment history found.</p>
          ) : (
            history.map((item) => (
              <div
                className="history-card"
                key={item.id}
              >
                <p>
                  <strong>Doctor:</strong>{" "}
                  {item.doctor?.name || "Doctor"}
                </p>

                <p>
                  <strong>Date:</strong>{" "}
                  {item.appointmentDate}
                </p>

                <p>
                  <strong>Time:</strong>{" "}
                  {item.appointmentTime?.slice(0, 5)}
                </p>

                <p>
                  <strong>Status:</strong>{" "}
                  {item.status}
                </p>
              </div>
            ))
          )}
        </section>

      </div>
    </div>
  );
}

export default MyAppointment;
