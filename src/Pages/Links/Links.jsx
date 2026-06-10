import React from 'react'
import "./Links.css"

const websiteLinks = [
    {
        name: "LinkedIn ",
        url: "https://www.linkedin.com/in/gunasekaran-saravanan/"
    }, {
        name: "Github",
        url: "https://github.com/gunaindia1983-bit"

    }, {
        name: "Google Meet",
        url: "https://meet.google.com/nvs-qrpc-vgd"
    }]



const LinkCards = ({ item }) => {
    return (
        <div className="links-card" onClick={(e) => window.open(item.url, "_blank", "noopener,noreferrer")}>
            
                <div className="links-card-text" >{item.name}   </div>
                <div className="links-card-arrow">↗</div>
          

        </div>
    )
}
const Links = () => {
    return (
        <div className='links-container'>
            <div className="links-label">LINKS</div>
            <div className="link-card-container">
                {websiteLinks.map((item, index) => (
                <LinkCards key={index} item={item} />
            ))}
            </div>
            

        </div>
    )
}

export default Links;
