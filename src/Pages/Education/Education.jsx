import React from 'react'
import './Education.css'
import { assets,education } from '../../assets/assets';
import { useState } from 'react';

const EducationCard = ({ item }) => {
    const [open, setOpen] = useState(false)

    return (
        <div className="edu-card">
            <div className="edu-header">
                <div className="edu-left">
                    <div className="edu-icon">
                        <img src={item.icon} alt="" className="" />
                    </div>
                    <div className="text">
                        <div className="edu-title">{item.college}</div>
                        <div className="edu-subtitle">{item.degree}</div>
                        <div className="edu-country">📍 {item.country}</div>
                    </div>



                </div>

                <div className="edu-right">
                    <span className="edu-duration">{item.year}</span>
                    {(!open) ?
                        <button onClick={() => setOpen(true)} className='edu-toggle-btn'>⌄</button> :
                        <button onClick={() => setOpen(false)} className='edu-close-btn'>x</button>}
                </div>


            </div>
            {open && item.description && (
                <div className="edu-card-content">
                    {item.description}
                </div>
            )}


        </div>
    )

}

const Education = () => {
    console.log("Education called")
    return (
        <div className='edu-container'>
            <h4 className='edu-label'>EDUCATION</h4>
            {education.map((item, index) => (
                <EducationCard key={index} item={item} />
            ))}

        </div>
    )
}

export default Education
