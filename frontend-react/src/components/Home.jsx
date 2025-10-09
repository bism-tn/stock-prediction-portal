import React from 'react'
import Button from './Button'

const Home = () => {
  return (
    <>
       <div className="d-flex justify-content-center align-items-center vh-100 bg-light ">
      <div className="card shadow-lg rounded-4" style={{ width: "50rem" }}>
        <div className="card-body text-center">
          <h5 className="card-title fw-bold">Stock Prediction App</h5>
          <h6 className="card-subtitle mb-3 text-muted">
            Powered by Machine Learning
          </h6>
          <p className="card-text">
            Predict stock trends with precision using advanced machine learning
            models. Analyze historical data, identify market patterns, and make
            informed investment decisions with real-time insights.
          </p>
          <div className="d-flex justify-content-center gap-3">
             <Button text='Login'class='btn-outline-info'/>

          </div>
        </div>
      </div>
    </div>

    </>
  )
}

export default Home