import React from 'react'

const Foot = () => {
  return (
    <>
    <footer className='footer '>
        <hr className='border-bottom'/>
              <p className="text-muted text-center">
        © {new Date().getFullYear()} Stock Pred — Powered by Machine Learning
      </p>
    </footer>
    
    </>
  )
}

export default Foot