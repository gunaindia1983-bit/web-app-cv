import React, { useState } from 'react'
import "./Experience.css"
import { assets,experienceData } from '../../assets/assets.js'
import { FaReact, FaJs, FaCss3, FaHtml5, FaNodeJs } from "react-icons/fa";


const ExperienceCards = ({ item }) => {

    const [open, setOpen] = useState(false);
    return (
        <div className="card">
            <div className="card-header">
                <div className="left">
                    <div className="icon"><img src={item.icon} alt="" /></div>
                    <div>
                        <div className="title">{item.company}</div>
                        <div className="subtitle">{item.position}</div>
                    </div>
                </div>

                <div className="right">

                    <span className="duration">{item.duration}</span>
                    {!open ? (
                        <button onClick={(e) => setOpen(true)} className="toggle-btn">⌄</button>) :
                        (<button onClick={(e) => setOpen(false)} className="close-btn">x</button>)
                    }
                </div>

            </div>

            {open && item.description && (
                <div className="card-content">{item.description}
                </div>
            )}
        </div>
    )

}


const Experience = ({ key }) => {

    const icons = [
        assets.Azure,
        assets.databricks,
        assets.mongodb,
        assets.PythonEmblem,
        assets.Qlik,
        assets.react,
        assets.SAS,
        assets.sql,
        assets.tableau,
        assets.mongodb,
        assets.shellScript
    ];

    

    return (
        <div className="exp-container">

            {/*Experince*/}
            <h4 className="heading">EXPERIENCE</h4>

            {experienceData.map((item, index) => (
                <ExperienceCards key={index} item={item} />
            ))}


            {/*Tech Stack*/}
            <h4 className="heading">TECH STACK</h4>
            <div className="slider">

                <div className="slider-track">
                    {icons.map((item, index) => (
                        // <div className="icon-slide" key={`icon-1-${index}`}>
                        <div className="icon-slide">

                            <img src={item} alt="" />
                        </div>

                    ))}
                    {icons.map((item, index) => (
                        // <div className="icon-slide" key={`icon-2-${index}`}>
                        <div className="icon-slide">
                            <img src={item} alt="" />
                        </div>
                    ))}

                </div>

            </div>
        </div>

    )
}

export default Experience;
