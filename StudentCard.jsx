import React from 'react'


function StudentCard({ name, course }) {
  return (
    <div className="bg-blue-100 p-4 rounded-lg shadow">
      <h2 className="text-xl font-bold">{name}</h2>
      <p className="text-gray-700">{course}</p>
    </div>
  );
}




export default StudentCard
