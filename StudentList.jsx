import React from 'react'

import { useState } from "react";
import StudentCard from "./StudentCard";

function StudentList() {

  const [students, setStudents] = useState([
    { id: 1, name: "Muhsin", course: "Computer Engineering" },
    { id: 2, name: "Arun", course: "Mechanical Engineering" },
    { id: 3, name: "Rahul", course: "Civil Engineering" }
  ]);

  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  function addStudent(e) {
    e.preventDefault();

    if (name.trim() === "" || course.trim() === "") {
      alert("Please fill all fields");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      course: course.trim()
    };

    setStudents([...students, newStudent]);

    setName("");
    setCourse("");
  }

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">

      <h1 className="text-3xl font-bold text-center text-blue-600 mb-4">
        Student List
      </h1>

      <h2 className="text-xl font-bold text-center mb-5">
        Total Students: {students.length}
      </h2>

      <form onSubmit={addStudent} className="space-y-3">

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 border rounded-lg"
        />

        <input
          type="text"
          placeholder="Enter Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          className="w-full p-3 border rounded-lg"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700"
        >
          Add Student
        </button>

      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">

        {students.map((student) => (
          <StudentCard
            key={student.id}
            name={student.name}
            course={student.course}
          />
        ))}

      </div>

    </div>
  );
}




export default StudentList