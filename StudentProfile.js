import React from "react";

function StudentProfile({ student, onEdit }) {
  return (
    <div className="card">
      <h2>{student.name}</h2>
      <p><b>Age:</b> {student.age}</p>
      <p><b>Course:</b> {student.course}</p>
      <p><b>Email:</b> {student.email}</p>

      <button onClick={onEdit}>Edit</button>
    </div>
  );
}

export default StudentProfile;