import React from 'react'
import './Skills.css'
import {DataSkills} from '../../assets/assets'

const Skills = () => {

  const skill = [
    'Python Development',
    'SAS Reports',
    'SQL Server',
    'React Web Application',
    
    'Azure Datafactory',
    'QlikSense',
    'Mongo DataBase']

  return (
    <div className='skills-container'>
      <div className="skills-heading">SKILLS</div>

      <div className="skills-box">
        {DataSkills.map((item,index)=>(
          <div className='skills-box-card' key={index}>
          <p >{item}</p>
          </div>

        ))}
      </div>
      

        
        {/* <p>Python</p>
        <p>SAS</p>
        <p>React JavaScript</p>
        <p>SQL</p>
        <p>Azure</p>
        <p>QlikSense</p>
        <p>Mongo DB</p> */}
      </div>
    
  )
}

export default Skills
