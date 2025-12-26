import React from 'react'
import { Outlet } from 'react-router-dom'

// Outlet: The simplest way to render nested routes. It acts as a placeholder where child routes will be rendered.

const Dashboard = () => {
  return (
    <div className='text-black'>
      Dashboard Page
      <Outlet/> 
    </div>
  )
}

export default Dashboard
