import React from 'react'
import myPDF from '../../assets/invite.pdf';
import profile from '../../assets/profile.jpg';
import { assets } from '../../assets/assets'
import './Sidebar.css';
import Experience from '../Experience/Experience';

const Sidebar = () => {
    return (
        <div className="app-container">
            <aside className='sidebar-container'>
                <div className="sidebar-top">
                    <div className="sidebar-intro">
                        <img src={assets.profile} alt="" />
                        <h2 className="header">Hello, I'm Guna Saravanan</h2>
                        <p className="role">Data Analyst, Data Engineer & Data Scientist.</p>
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
                            delipvery-app
                        </a></p>
                        <p>📞 +1 (519)-500-9658</p>
                        <p>✉ gunasekaran@gmail.com</p>
                    </div>
                    <div className="sidebar-btn">
                        <button className="btn-light">Download CV</button>
                        <button className="btn-dark">Contact Me</button>
                    </div>

                </div>
            </aside>
            <main className="app-container">
                <Experience />
            </main>
              
            </div>
        
    )
}

export default Sidebar

// import React, { useState } from "react";
// import profile from '../../assets/profile.jpg';
// import { assets } from '../../assets/assets'
// import './Sidebar.css';
// import Main from '../Main/Main';

// const Sidebar = () => {

//   const [expanded, setExpanded] = useState(false);

//   const clickHandler = () => {
//     if (!expanded) {
//       setExpanded(true);
//     }
//     else {
//       setExpanded(false);
//     }

//   }

//   return (
//     <div className="container">
//       {/* ✅ SIDEBAR (STICKY) */}
//       <aside className="sidebar">
//         <div className="card profile">
//           <img
//             src={assets.vite}
//             alt="profile"
//             className="avatar"
//           />

//           <h2>
//             Hello I’m <br />
//             <span>Gunasekaran Saravanan</span>
//           </h2>

//           <p className="role">
//             Data and Analytics, Busisnes
//             Intelligence and Software Development
//           </p>

//           <div className="badge">
//             <span className="dot"></span> Available for work
//           </div>

//           <p className="location">📍 Toronto, Canada</p>
//         </div>

//         <div className="card contact">
//           <p>🌐 <a href="https://delipvery-app-frontend.onrender.com" target="_blank" rel="noopener noreferrer">
//             delipvery-app
//           </a></p>
//           <p>📞 +1 (519)-500-9658</p>
//           <p>✉ gunasekaran9600@gmail.com</p>

//           <button className="btn light">Download CV</button>
//           <button className="btn dark">Contact Me</button>
//         </div>
//       </aside>

//       <Main/>

     
//     </div>
//   );
// };

// export default Sidebar;
