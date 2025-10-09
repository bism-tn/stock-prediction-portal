import React from 'react'
import Button from './Button'
import Head from './Head'
import Foot from './Foot'

const Home = () => {
  return (
    <>
    
        <div className="container">
        <div className='p-5 text-center bg-light-dark rounded'>
            <h1 className='text-light'>Stock Prediction App</h1>
            <p className="lead text-light">Predict stock trends with precision using advanced machine learning models. Analyze historical data, identify market patterns, and make informed investment decisions with real-time insights.</p>
            <Button text="Explore Now" class="btn-info" url="/dashboard" />
        </div>
    </div>
    

    </>
  )
}

export default Home