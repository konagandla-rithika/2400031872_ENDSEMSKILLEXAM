import React, { useState } from "react";

export default function StudentRegistration() {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: ""
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    alert(
      `Student Registered:\nName: ${student.name}\nEmail: ${student.email}\nCourse: ${student.course}`
    );
  };

  return (
    <div className="form-container">
      <h2>Student Registration</h2>

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={student.name}
        onChange={handleChange}
        className="form-input"
      />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={student.email}
        onChange={handleChange}
        className="form-input"
      />

      <input
        type="text"
        name="course"
        placeholder="Enter Course"
        value={student.course}
        onChange={handleChange}
        className="form-input"
      />

      <button onClick={handleSubmit} className="form-btn">
        Register
      </button>
    </div>
  );
}
