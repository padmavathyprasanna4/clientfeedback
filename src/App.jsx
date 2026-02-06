import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import OurProjects from "./pages/OurProjects";
import FeedbackForm from "./pages/FeedbackForm";
import Testimonials from "./pages/Testimonials";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import "./index.css";

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<OurProjects />} />
        <Route path="/ourprojects" element={<OurProjects />} />
        <Route path="/feedbackform" element={<FeedbackForm />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        {/* Add any additional routes here */}
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;
