import React from "react";

export default function FeedbackForm() {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    feedback: "",
  })

  functionhandleChange(e) {
    const {name, value} = e.target;
  }

  return (
    <section className = 'card'>
      <h1 className = 'title'>Feedback Form</h1>

      <form className = 'form'>
        <label className = 'field'>
          <span>Name</span>
          <input
            type = 'text'
            name = 'name'
            value = {formData.name}
            onChange = {handleChange}
            placeholder = 'Insert Name'
          />
        </label>

        <label className = 'field'>
          <span>Email</span>
           <input 
             type = 'email'
             name = 'email'
             value = {formData.email}
             onChange = {handleChange}
             placeholder = 'Insert Email'
           />   
        </label>

        <lablel className = 'label'>
          <span>Feedback</span>
          <input
            name = 'feedback'
            value = {formData.feedback}
            onChange = {handleChange}
            placeholder = 'Provide your feedback here...'
          />
        </lablel>
        
        <button className = 'Button' type = 'submit'>
          Submit
        </button>
      </form>
    </section>
  )
}