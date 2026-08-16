import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Doctors from "./pages/Doctors";
import Appointment from "./pages/Appointment";
import MyAppointment from "./pages/MyAppointment";
import DoctorDetails from "./pages/DoctorDetails";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/doctors"
          element={<Doctors />}
        />

        <Route
          path="/doctor/:id"
          element={<DoctorDetails />}
        />

        <Route
          path="/appointment"
          element={<Appointment />}
        />

        <Route
          path="/my-appointment"
          element={<MyAppointment />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;