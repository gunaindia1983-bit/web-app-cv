import React from 'react'
import './MainContext.css'
import Intro from '../Intro/Intro'
import Experience from '../Experience/Experience'
import Projects from '../Projects/Projects'
import Education from '../Education/Education'
import Links from '../Links/Links'
import Contact from '../Contact/Contact'
import Skills from '../Skills/Skills'
import Footer from '../Footer/Footer'

const MainContext = () => {
  return (
   

      <main className='main-context'>
      <Intro/>
      <Skills/>
      <Projects/>
      <Experience/>
      
      <Education/>
      <Links/>
      <Contact />
    </main>
      
   
    
  
  )
}

export default MainContext
