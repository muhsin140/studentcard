import React from 'react'

const CourseCard = (props) => {
    const course = props.course;
    console.log(course);
    
  return (
    <div className=' flex flex-col gap-2 border-2 w-fit p-2 border-black'>
        <img width={350} src={course?.image} alt={course?.name} />
        <h3 className=' text-x1 font-bold'>{course?.name}</h3>
        <div className=' flex gap-2'>
            <img src="/lesson.svg" alt="lesson" />
            <span>{course?.modules}MODULES</span>
            <img src="/clock.svg" alt="duration" />
            <span>{course?.duration}MONTHS</span>
        </div>
        <a href="#" className=' underline'>Next Batch</a>
        <p>Kochi - Dec 14, 2026 (offline)</p>
        <p>Calicut - Dec 15, 2026 (offline)</p>
        <p className=' text-x1 font-bold text-orange-600'>View Details</p>
    </div>
  )
}

export default CourseCard