import React from 'react'

const DashboardCard = ({title,value}) => {
  return (
    <div className='bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition'>
        <h3 className='text-gray-500'>{title}</h3>
        <p className='text-3xl font-bold mt-3'>{value}</p>
        
      
    </div>
  )
}

export default DashboardCard
