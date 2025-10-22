import React, { useState } from "react";

export default function FeedbackForm() {
  // One state object holds all fields
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    feedback: ""
  });

  const MAX = 200;
  const charsLeft = MAX - formData.feedback.length;

  // Single change handler for all inputs, keyed by the input's name attribute
  function handleChange(e) {
    const { name, value } = e.target;
    // Enforce max length on feedback in a friendly way
    if (name === "feedback" && value.length > MAX) return;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  const isIncomplete =
    formData.name.trim() === "" ||
    formData.email.trim() === "" ||
    formData.feedback.trim() === "";

  function handleSubmit(e) {
    e.preventDefault();
    // For this practice we just log and clear
    console.log("Submitted:", formData);
    alert("Thanks for the feedback!");
    setFormData({ name: "", email: "", feedback: "" });
  }

  return (
    <section className="card">
      <h1 className="title">User Feedback</h1>

      <form onSubmit={handleSubmit} className="form">
        <label className="field">
          <span>Name</span>
          <input
            type="text"
            name="name"                 // matches formData key
            value={formData.name}       // controlled input
            onChange={handleChange}     // single handler
            placeholder="Ada Lovelace"
          />
        </label>

        <label className="field">
          <span>Email</span>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="ada@example.com"
          />
        </label>

        <label className="field">
          <span>Feedback</span>
          <textarea
            name="feedback"
            value={formData.feedback}
            onChange={handleChange}
            placeholder="Tell us what you think…"
            rows={5}
          />
          <div className="helper">
            {charsLeft} characters left
          </div>
        </label>

        <button className="btn" type="submit" disabled={isIncomplete}>
          Submit
        </button>
      </form>

      {/* Live preview driven by state */}
      <div className="preview">
        <h2>Live Preview</h2>
        <p><strong>Name:</strong> {formData.name || "—"}</p>
        <p><strong>Email:</strong> {formData.email || "—"}</p>
        <p><strong>Feedback:</strong> {formData.feedback || "—"}</p>
      </div>
    </section>
  );
}
