import React, { useState } from "react";
import StudentProfile from "./StudentProfile";
import StudentForm from "./StudentForm";
import "./styles.css";

function App() {
  const [student, setStudent] = useState({
    name: "John Doe",
    age: 20,
    course: "B.Tech",
    email: "john@example.com"
  });

  const [editMode, setEditMode] = useState(false);

  return (
    <div className="container">
      <h1>Student Profile</h1>

      {editMode ? (
        <StudentForm student={student} onSave={(data) => {
          setStudent(data);
          setEditMode(false);
        }} />
      ) : (
        <StudentProfile student={student} onEdit={() => setEditMode(true)} />
      )}
    </div>
  );
}

export default App;