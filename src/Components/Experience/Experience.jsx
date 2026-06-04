import React, { useState } from 'react'
import "./Experience.css"
import { assets } from '../../assets/assets.js'
import { FaReact, FaJs, FaCss3, FaHtml5, FaNodeJs } from "react-icons/fa";


const ExperienceCards = ({ item }) => {

    const [open, setOpen] = useState(false);
    return (
        <div className="card">
            <div className="card-header">
                <div className="left">
                    <div className="icon"><img src={item.icon} alt="" className="" /></div>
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


const Experience = () => {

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

    const experienceData = [{
        company: "Essex Lake Group",
        position: "ADG Manage",
        duration: "Nov 2021 - Present",
        icon: assets.elg,
        description: "Responsible for managing the ADG team and overseeing the development of data analytics solutions for clients. Collaborate with cross-functional teams to ensure successful project delivery and client satisfaction."
    },
    {
        company: "Bell Canada",
        position: "Business Intelligence Developer",
        duration: "Jun 2020 - Aug 2021",
        icon: assets.Bell,
        description: "Developed and maintained business intelligence solutions using tools such as Power BI and SQL. Worked closely with stakeholders to gather requirements and deliver actionable insights to drive business decisions."

    }, {
        company: "BDO Canada",
        position: "Data Analytics Consultant",
        duration: "Jun 2019 - Mar 2020",
        icon: assets.bdo,
        description: "Provided data analytics consulting services to clients across various industries. Collaborated with clients to understand their business needs and developed customized analytics solutions."
    }, {
        company: "Nebula Controls",
        position: "Web Developer",
        duration: "Feb 2019 - Apr 2019",
        icon: assets.nebula,
        description: "Developed and maintained the company website using HTML, CSS, and React JavaScript. Collaborated with the marketing team to implement new features and improve user experience."
    }, {
        company: "Bell Canada",
        position: "Data Engineer, Coop",
        duration: "May 2018 - Dec 2018",
        icon: assets.Bell,
        description: "Designed and implemented data pipelines to extract, transform, and load data from various sources. Worked closely with data scientists and analysts to ensure data quality and availability for analysis."
    }, {
        company: "LTI Mindtree",
        position: "Data Warehousing Developer",
        duration: "May 2014 - Aug 2017",
        icon: assets.lti,
        description: "Developed datawarehousing solutions for clients in the retail and finance industries. Collaborated with cross-functional teams to gather requirements and deliver scalable data solutions."
    }
    ]

    const projects = [{
        name: "Fibit Fitness Tracking App",
        icon: assets.fitness,
        description: "A fitness tracking application that allows users to monitor their physical activity, set fitness goals, and track progress over time. The app integrates with wearable devices to provide real-time data on steps taken, calories burned, and heart rate.",
        link: "https://medium.com/@gunasekaran9600/data-engineering-toy-project-6a3486d673d4"
    }, {
        name: "Food Delivery App",
        icon: assets.food_delivery,
        description: "A food delivery application that allows users to browse restaurants, order food, and track their deliveries in real-time.",
        link: "https://delipvery-app-frontend.onrender.com"
    }, {
        name: "Fibit Fitness Tracking App",
        icon: assets.fitness,
        description: "A fitness tracking application that allows users to monitor their physical activity, set fitness goals, and track progress over time. The app integrates with wearable devices to provide real-time data on steps taken, calories burned, and heart rate.",
        link: "https://medium.com/@gunasekaran9600/data-engineering-toy-project-6a3486d673d4"
    }, {
        name: "Food Delivery App",
        icon: assets.food_delivery,
        description: "A food delivery application that allows users to browse restaurants, order food, and track their deliveries in real-time.",
        link: "https://delipvery-app-frontend.onrender.com"
    }]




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

            {/*Projects*/}
            {/* <h4 className="heading">PROJECTS</h4>

            <div className="proj-container">
            {projects.map((item, index) => (
                <ProjectCards key={index} item={item} />
            ))}
            </div> */}

            {/*Education*/}

        </div>
        
    )
}

export default Experience;

// <div className="slider">
//         <h4 className="heading">TECH STACK</h4>
//       <div className="slider-track">
//         {/* Render the first set of icons */}
//         {icons.map((icon, index) => (
//           <div className="icon-slide" key={`icon-1-${index}`}>
//             {icon}
//           </div>
//         ))}

//         {/* Render a duplicated set for a seamless infinite loop */}
//         {icons.map((icon, index) => (
//           <div className="icon-slide" key={`icon-2-${index}`}>
//             {icon}
//           </div>
//         ))}
//       </div>
//     </div>;

