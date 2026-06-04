import { useState } from 'react'
import Sidebar from './Pages/Sidebar/Sidebar'
import Intro from './Pages/Intro/Intro'
import Experience from './Pages/Experience/Experience'
import MainContext from './Pages/MainContext/MainContext'
import Footer from './Pages/Footer/Footer'

import './App.css'



function App() {


  return (
    <>
    <div className="app-container">
      <Sidebar />
      <MainContext />
      
    </div>
    <Footer/>
    </>
    
  )
}

export default App
