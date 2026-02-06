import React, { useState } from "react";
import "./FeedbackForm.css";
import smile from "../assets/smile.png"; // Update the path to your image

const FeedbackForm = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState("");
  const [rating, setRating] = useState(0);
  const [additionalComments, setAdditionalComments] = useState("");
  const [promotionalUse, setPromotionalUse] = useState("");
  const [selectedProject, setSelectedProject] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Feedback Submitted!");
  };

  return (
    <div className="feedback-container">

      <form className="feedback-form" onSubmit={handleSubmit}>
        <div className="form-left">
          <label>
            Your Full Name *
            <div className="name-fields">
              <input
                type="text"
                placeholder="First Name"
                value={fullName.split(" ")[0]}
                onChange={(e) => setFullName(e.target.value)}
              />
              <input
                type="text"
                placeholder="Last Name"
                value={fullName.split(" ")[1] || ""}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
          </label>

          <label>
            Email Address *
            <input
              type="email"
              placeholder="example@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label>
            What are you providing feedback on? *
            <select
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
            >
              <option value="">Please Select</option>
              <option value="Touristproject">Tourist Project</option>
              <option value="Ecommerceproject">Ecommerce Project</option>
              <option value="DivinePerfumeProject">Divine Perfume Project</option>
              <option value="RealEstateProject">Real Estate Project</option>
              <option value="LuxuryHandbagProject">Luxury Handbag Project</option>
              <option value="BabyProductsProject">Baby Products Project</option>
            </select>
          </label>

          <label>
            Date of Experience *
            <input
              type="date"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label>
            How would you rate your experience? *
            <div className="rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  onClick={() => setRating(star)}
                  className={rating >= star ? "filled" : ""}
                >
                  ★
                </span>
              ))}
            </div>
          </label>

          <label>
            Please share any additional comments or suggestions
            <textarea
              value={additionalComments}
              onChange={(e) => setAdditionalComments(e.target.value)}
              placeholder="Your comments"
            />
          </label>

          <label>
            May we use your feedback for promotional purposes (e.g., testimonials)? *
            <div className="radio-buttons">
              <label>
                Yes, you may use my feedback
                <input
                  type="radio"
                  value="yes"
                  checked={promotionalUse === "yes"}
                  onChange={() => setPromotionalUse("yes")}
                />
              </label>
              <label>
                No, please keep my feedback private
                <input
                  type="radio"
                  value="no"
                  checked={promotionalUse === "no"}
                  onChange={() => setPromotionalUse("no")}
                />
              </label>
            </div>
          </label>

          <button type="submit">Submit Feedback</button>
        </div>

      
      </form>
    </div>
  );
};

export default FeedbackForm;
