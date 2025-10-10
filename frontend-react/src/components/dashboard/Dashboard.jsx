import React, { useEffect } from 'react'
import axios from 'axios' 
import axiosInstance from '../../axiosinstance'

const Dashboard = () => {
  const accessToken = localStorage.getItem('accessToken')
  

  useEffect(() => {
    const fetchProtectedData = async () => {
      try {
        const response = await axiosInstance.get(
          '/protected-view/',
       
        )
        
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    if (accessToken) {
      fetchProtectedData()
    } else {
      console.warn('⚠️ No access token found in localStorage')
    }
  }, [accessToken])

  return <div className='text-light'>Dashboard</div>
}

export default Dashboard
