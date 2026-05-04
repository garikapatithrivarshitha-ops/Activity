import React from "react";

function StudentProfile({ student, onEdit }) {
  return (
    <div className="card">
      <h2>{student.name}</h2>
      <p>Age: {student.age}</p>
      <p>Course: {student.course}</p>
      <p>Email: {student.email}</p>
      <button onClick={onEdit}>Edit</button>
    </div>
  );
}

export default StudentProfile;