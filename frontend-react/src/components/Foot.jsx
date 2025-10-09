import React from 'react'

const Foot = () => {
  return (
    <>
  <footer className='footer py-3 my-4'>
    <hr className='border-bottom' />
    <p className='text-light text-center'>© {new Date().getFullYear()} Stock Pred — Powered by Machine Learning</p>
    </footer>
    
    </>
  )
}

export default Foot