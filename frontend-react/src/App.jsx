import { useState } from 'react'
import Head from './components/Head'
import Foot  from './components/Foot'
import Home from './components/Home'
import  { BrowserRouter,Routes,Route} from "react-router-dom"



import'./assets/css/style.css'
import Register from './components/Register'
import Signin from './components/Signin'
import Authprovider from './Authprovider'
import Dashboard from './components/dashboard/Dashboard'
import PrivateRoute from './PrivateRoute'
import PublicRoute from './PublicRoute'

function App() {
  

  return (
    <>
    <Authprovider>
      <BrowserRouter>
      <Head/>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/register' element={<PublicRoute><Register/></PublicRoute>}></Route>
        <Route path='/login' element={<PublicRoute><Signin/></PublicRoute>}></Route>
        <Route path='/dashboard' element={<PrivateRoute><Dashboard/></PrivateRoute>}></Route>
      </Routes>
       <Foot/>
      </BrowserRouter>
      </Authprovider>
    
      
      

    </>
  )
}

export default App
