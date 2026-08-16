import { useParams, useNavigate } from "react-router-dom";
import doctors from "../data/doctors";
import "./DoctorDetails.css";

function DoctorDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const doctor = doctors.find(
    (doctor) => doctor.id === id
  );

  if (!doctor) {
    return (
      <div className="doctor-details-page">
        <div className="doctor-details-box">
          <h1>Doctor Not Found</h1>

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

        <div className="doctor-rating">
          ⭐ {doctor.rating} Rating
        </div>

        <div className="details-item">
          <strong>Experience</strong>
          <span>{doctor.experience}</span>
        </div>

        <div className="details-item">
          <strong>About</strong>
          <span>{doctor.about}</span>
        </div>

        <div className="details-item">
          <strong>Available Days</strong>
          <span>{doctor.days}</span>
        </div>

        <div className="details-item">
          <strong>Consultation Fee</strong>
          <span>{doctor.fee}</span>
        </div>

        <button
          className="book-doctor-button"
          onClick={() =>
            navigate(`/appointment?doctor=${doctor.id}`)
          }
        >
          Book Appointment
        </button>
      </div>
    </div>
  );
}

export default DoctorDetails;