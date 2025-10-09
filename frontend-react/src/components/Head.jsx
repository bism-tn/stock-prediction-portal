
import React from 'react'
import Button from './Button'

const Head = () => {
  return (
    <>
<nav className="navbar navbar-expand-md navbar-light bg-light px-4">
      <div className="container-fluid">
        {/* Brand Name */}
        <a className="navbar-brand fw-bold" href="#">
          Stock Pred
        </a>

        {/* Toggler Button (visible only on small screens) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible Buttons Section */}
        <div
          className="collapse navbar-collapse justify-content-end"
          id="navbarNav"
        >
          <div className="d-flex gap-2 mt-3 mt-md-0">
           
           <Button text='Login'class='btn-outline-info'/>
           <Button text='Register' class='btn-info'/>
          </div>
        </div>
      </div>
    </nav>

    
    </>
  )
}

export default Head