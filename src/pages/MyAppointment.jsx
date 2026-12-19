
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
  const [cancellingId, setCancellingId] = useState(null);

  // Authentication headers
  const getAuthHeaders = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      throw new Error("Your session has expired. Please login again.");
    }

    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
  };

  // Check whether an appointment is in the future
  const isUpcoming = (item) => {
    if (item.status?.toUpperCase() === "CANCELLED") {
      return false;
    }

    const appointmentDateTime = new Date(
      `${item.appointmentDate}T${item.appointmentTime || "00:00"}`
    );

    return (
      !Number.isNaN(appointmentDateTime.getTime()) &&
      appointmentDateTime >= new Date()
    );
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
          headers: getAuthHeaders(),
        }
      );

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login", { replace: true });
        return;
      }

      if (!response.ok) {
        throw new Error("Failed to load appointments.");
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Invalid appointment data received.");
      }

      setAppointments(data);
    } catch (err) {
      console.error("Appointment fetch error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Authentication and initial loading
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (!savedUser || !token) {
      navigate("/login", { replace: true });
      return;
    }

    try {
      const loggedUser = JSON.parse(savedUser);

      if (!loggedUser.email) {
        navigate("/login", { replace: true });
        return;
      }

      setUser(loggedUser);
      fetchAppointments(loggedUser.email);
    } catch (err) {
      console.error("User data error:", err);
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  // Categorize appointments
  const upcomingAppointments = appointments.filter(isUpcoming);

  const history = appointments.filter(
    (item) => !isUpcoming(item)
  );

  // Cancel appointment
  const cancelAppointment = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmed) return;

    try {
      setCancellingId(id);
      setError("");

      const response = await fetch(
        `${API_URL}/api/appointments/${id}/cancel`,
        {
          method: "PUT",
          headers: getAuthHeaders(),
        }
      );

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login", { replace: true });
        return;
      }

      if (!response.ok) {
        throw new Error("Unable to cancel appointment.");
      }

      alert("Appointment cancelled successfully!");

      await fetchAppointments(user.email);
    } catch (err) {
      console.error("Cancellation error:", err);
      setError(err.message);
    } finally {
      setCancellingId(null);
    }
  };

  if (!user) return null;

  if (loading) {
    return (
      <div className="my-appointment-page">
        <div className="my-appointment-box">
          <h2>Loading your appointments...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="my-appointment-page">
      <div className="my-appointment-box">

        <h1>My Appointments</h1>

        <p>Welcome, {user.name}!</p>

        <button
          onClick={() => fetchAppointments(user.email)}
          disabled={loading}
        >
          Refresh Appointments
        </button>

        {error && (
          <div className="no-appointment">
            <p>{error}</p>
            <button onClick={() => fetchAppointments(user.email)}>
              Try Again
            </button>
          </div>
        )}

        {/* Upcoming appointments */}
        <section>
          <h2>Upcoming Appointments</h2>

          {upcomingAppointments.length > 0 ? (
            upcomingAppointments.map((item) => (
              <div className="appointment-card" key={item.id}>
                <p>
                  <strong>Patient:</strong> {item.patientName}
                </p>

                <p>
                  <strong>Email:</strong> {item.email}
                </p>

                <p>
                  <strong>Doctor:</strong>{" "}
                  {item.doctor?.name || "Doctor"}
                </p>

                <p>
                  <strong>Specialization:</strong>{" "}
                  {item.doctor?.specialization || "N/A"}
                </p>

                <p>
                  <strong>Date:</strong> {item.appointmentDate}
                </p>

                <p>
                  <strong>Time:</strong>{" "}
                  {item.appointmentTime?.slice(0, 5)}
                </p>

                <p className="confirmed">
                  <strong>Status:</strong> {item.status}
                </p>

                <button
                  className="cancel-button"
                  onClick={() => cancelAppointment(item.id)}
                  disabled={cancellingId === item.id}
                >
                  {cancellingId === item.id
                    ? "Cancelling..."
                    : "Cancel Appointment"}
                </button>
              </div>
            ))
          ) : (
            <div className="no-appointment">
              <p>You don't have any upcoming appointments.</p>

              <button onClick={() => navigate("/doctors")}>
                Book Appointment
              </button>
            </div>
          )}
        </section>

        {/* Appointment history */}
        <section className="history-section">
          <h2>Appointment History</h2>

          {history.length === 0 ? (
            <p>No appointment history found.</p>
          ) : (
            history.map((item) => (
              <div className="history-card" key={item.id}>
                <p>
                  <strong>Doctor:</strong>{" "}
                  {item.doctor?.name || "Doctor"}
                </p>

                <p>
                  <strong>Date:</strong> {item.appointmentDate}
                </p>

                <p>
                  <strong>Time:</strong>{" "}
                  {item.appointmentTime?.slice(0, 5)}
                </p>

                <p>
                  <strong>Status:</strong>{" "}
                  {item.status?.toUpperCase() === "CANCELLED"
                    ? "CANCELLED"
                    : "PAST APPOINTMENT"}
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
