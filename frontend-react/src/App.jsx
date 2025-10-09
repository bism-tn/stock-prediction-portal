import { useState } from 'react'
import Head from './components/Head'
import Foot  from './components/Foot'
import Home from './components/Home'
import  { BrowserRouter,Routes,Route} from "react-router-dom"



import'./assets/css/style.css'
import Register from './components/Register'
import Signin from './components/Signin'
import Authprovider from './Authprovider'

function App() {
  

  return (
    <>
    <Authprovider>
      <BrowserRouter>
      <Head/>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/register' element={<Register/>}></Route>
        <Route path='/login' element={<Signin/>}></Route>

      </Routes>
       <Foot/>
      </BrowserRouter>
      </Authprovider>
    
      
      

    </>
  )
}

export default App
