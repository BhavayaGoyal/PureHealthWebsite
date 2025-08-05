import { Routes, Route } from "react-router-dom";
import HospitalFront from "./HospitalFront";
import LoginPage from "./LoginPage";
import Appointment from "./Appointment";
import NewPatients from "./NewPatients";
import ReturningPatients from "./ReturningPatients";
import ReferringPhysicians from "./ReferringPhysicians";
import OnlineReferralForm from "./OnlineReferralForm";
import Contact from "./Contact";
import ForgotPasswordPage from "./ForgotPasswordPage";
import Services from "./Services";
import Doctors from "./Doctors";
import AboutUs from "./AboutUs";
import AOS from "aos";
import DiseaseSearchBar from "./DiseaseSearchBar";
import React, { useEffect } from "react";
import DiseasePage from './pages/DiseasePage';
import ScrollToTop from './ScrollToTop';
import "aos/dist/aos.css";
import SignupPage from "./SignupPage";
import LocationDetail from './pages/LocationDetail';
function App() {
  useEffect(() => {
  AOS.init({ duration: 1000, once: true });
}, []);
  return (
     <>
    <ScrollToTop />
    <Routes>
      <Route path="/" element={<HospitalFront />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/Book-Appointment" element={<Appointment/>}></Route>
      <Route path="/new-patient" element={<NewPatients/>}></Route>
      <Route path="/returning-patients" element={<ReturningPatients/>}> </Route>
      <Route path="/referring-physicians" element={<ReferringPhysicians/> }> </Route>
      <Route path="/referral-form" element={<OnlineReferralForm/>}></Route>
      <Route path="/contact" element={<Contact/>} ></Route>
      <Route path="/services" element={<Services/>} ></Route>
      <Route path="/signup" element={<SignupPage/>}></Route>
      <Route path="/doctors" element={<Doctors/> }> </Route>
      <Route path="/about" element= {<AboutUs/>} ></Route>
      <Route path="/disease/:slug" element={<DiseasePage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/DiseaseSearchBar" element={<DiseaseSearchBar />} />
     <Route path="/locations/:slug" element={<LocationDetail />} />

      {/* other routes */}
    </Routes>
    </>
  );
}

export default App;
