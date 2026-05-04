import React, { useState } from "react";

function StudentForm({ student, onSave }) {
  const [form, setForm] = useState(student);

  return (
    <form className="card" onSubmit={(e) => {
      e.preventDefault();
      onSave(form);
    }}>
      <input name="name" value={form.name} onChange={(e)=>setForm({...form, name:e.target.value})} />
      <input name="age" value={form.age} onChange={(e)=>setForm({...form, age:e.target.value})} />
      <input name="course" value={form.course} onChange={(e)=>setForm({...form, course:e.target.value})} />
      <input name="email" value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})} />
      <button type="submit">Save</button>
    </form>
  );
}

export default StudentForm;