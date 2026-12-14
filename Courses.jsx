import React from 'react'
import CourseCard from './CourseCard'

const Courses = () => {
  
            
                const courses = [
                    {
                    name: "Full-Stack Digital Marketing With AI",
                    modules: 35,
                    duration: 5,
                    image: '/DM.jpg'
                },
            
                {
                    name: "Data Science and AI Engineering",
                    modules: 6,
                    duration: 6,
                    image: "/DS.jpg"

                },
                {
                   name: "UI/UX Designing With AI",
                    modules: 7,
                    duration: 6,
                    image: "/UIUX.jpg" 
                }

            ]


    return (
        <section className=' flex gap-2 p-5'>
            {
                courses.map((course, indx) => {
                    return(
                    <CourseCard course={course}/>
                    )
                    
                })
            }
        </section>
      
    )
}

export default Courses