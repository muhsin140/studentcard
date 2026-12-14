import React from 'react'

const UserCard = ({user}) => {
  return (
    <div className=' flex flex-col items-center gap-2 justify-center p-5 border border-red-600'>
        <div className=' w-[100px] overflow-hidden h-[100px] rounded-full'>
            <img className=' h-full w-full object-cover ' src={user.avatar} alt={user.name} />
        </div>
        <h1 className=' text-2xl font-bold'>
            {user.name}
        </h1>
        <p className=' font-bold italic'>{user.email}</p>

    </div>
  )
}

export default UserCard 