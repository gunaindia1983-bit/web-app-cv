import React from 'react'
import './Intro.css'
import Experience from '../Experience/Experience'
import Projects from '../Projects/Projects'
import Education from '../Education/Education'
import {Introduction} from '../../assets/assets'

const Intro = () => {
  return (
    <div className="intro-container">
          <div className="header">ABOUT</div>
          <p> {Introduction }</p>
          {/* <p>

            Over ten years of experience is design, implementation and manitenance of
            Data Analytics, Data Science and Data warehousing projects.
            I am Alex Morgan, a passionate Web Designer & Developer
            residing in Berlin, Germany. My expertise lies at the
            intersection of visual design and technical implementation.
          </p>
          <p>
            With over 5 years of experience in creating visually
            stunning and user-centric websites, I've honed my skills in
            both front-end and back-end development.
          </p> */}
    </div>
  )
}

export default Intro
