import React, {useRef} from 'react'
import { assets } from '../../assets/assets'
import './Sidebar.css';

const Sidebar = () => {

    const targetRef = useRef(null);

    const contactMe = () =>{

        targetRef.current.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });

    };

  return (
    
      <div className="sidebar-container">
        <div className="sidebar-top">
                    <div className="sidebar-intro">
                        <img src={assets.sample_pic} alt="" />
                        <div className="intro-text">Hello, I'm Gunasekaran Saravanan</div>
                        <div className="role">Data Analyst, Data Engineer & Data Scientist.</div>
                    </div>
                    <div className="badge">
                        <span className="dot"></span> Available for work
                    </div>
                    <div className="sidebar-location">
                        <p className="location">📍 Toronto, Canada</p>
                    </div>
                </div>
                <div className="sidebar-bot">
                    <div className="sidebar-text">
                        <p>🌐 <a href="https://delipvery-app-frontend.onrender.com" target="_blank" rel="noopener noreferrer">
                            React front-end application
                        </a></p>
                        <p>📞 +1 (519)-500-9658</p>
                        <p>✉ gunasekaran@gmail.com</p>
                    </div>
                    <div className="sidebar-btn">
                        <a href={assets.Resume} className="btn-light" download="Resume.pdf" target="_blank">Download CV</a>
                        {/* <button className="btn-light"></button> */}
                        <a href="#contact-me" className="btn-dark">Contact Me</a>
                        {/* <button className="btn-dark" onClick={contactMe}>Contact Me</button> */}
                    </div>

                </div>
      
    </div>
   
    
  )
}

export default Sidebar
