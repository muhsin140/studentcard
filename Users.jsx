import React from 'react'
import UserCard from './UserCard';

const Users = () => {

  const users = [
  {
    id: 1,
    name: "John Carter",
    email: "john@example.com",
    avatar: "john.jpg"
  },
  {
    id: 2,
    name: "Emma Wilson",
    email: "emma@example.com",
    avatar: "emma.jpg"
  },
  {
    id: 3,
    name: "James Miller",
    email: "james@example.com",
    avatar: "james.jpg"
  },
  {
    id: 4,
    name: "Sophia Davis",
    email: "sophia@example.com",
    avatar: "davis.jpg"
  },
  {
    id: 5,
    name: "Daniel Brown",
    email: "daniel@example.com",
    avatar: "dani.jpg"
  }
];
  return (
    <div className=' p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5'>
        {
            users.map((user, indx) => {
                return(
                    <UserCard key={user.id} user={user}/>
                )
            })
        }


    </div>
  )
}

export default Users