import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Healthcare Made Simple with WeCare 🏥</h1>

          <p>
            Find trusted doctors, book appointments, and manage your
            healthcare easily in one place.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={() => navigate("/doctors")}
            >
              Find a Doctor
            </button>

            <button
              className="secondary-btn"
              onClick={() => navigate("/appointment")}
            >
              Book Appointment
            </button>
          </div>
        </div>
      </section>

      <section className="services">
        <h2>Our Healthcare Services</h2>

        <div className="service-container">
          <div className="service-card">
            <div>👨‍⚕️</div>
            <h3>Find Doctors</h3>
            <p>
              Search and find experienced doctors based on their
              specialization.
            </p>
          </div>

          <div className="service-card">
            <div>📅</div>
            <h3>Easy Appointments</h3>
            <p>
              Book your doctor appointment quickly and conveniently.
            </p>
          </div>

          <div className="service-card">
            <div>💙</div>
            <h3>Trusted Healthcare</h3>
            <p>
              Get access to reliable healthcare services through WeCare.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;