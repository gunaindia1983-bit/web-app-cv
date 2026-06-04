import React, { useState, useEffect, useRef } from 'react'
import './Projects.css'
import { assets } from '../../assets/assets'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const projects = [{
    name: "Fibit",
    icon: assets.fitness,
    description: "A fitness tracking application that allows users to monitor their physical activity, set fitness goals, and track progress over time.",
    link: "https://medium.com/@gunasekaran9600/data-engineering-toy-project-6a3486d673d4"
}, {
    name: "Fuber",
    icon: assets.food_delivery,
    description: "A food delivery application that allows users to browse restaurants, order food, and track their deliveries in real-time.",
    link: "https://delipvery-app-frontend.onrender.com"
}, {
    name: "Fibit",
    icon: assets.fitness,
    description: "A fitness tracking application that allows users to monitor their physical activity, set fitness goals, and track progress over time.",
    link: "https://medium.com/@gunasekaran9600/data-engineering-toy-project-6a3486d673d4"
}, {
    name: "Fuber",
    icon: assets.food_delivery,
    description: "A food delivery application that allows users to browse restaurants, order food, and track their deliveries in real-time.",
    link: "https://delipvery-app-frontend.onrender.com"
},
{
    name: "Fibit",
    icon: assets.fitness,
    description: "A fitness tracking application that allows users to monitor their physical activity, set fitness goals, and track progress over time. ",
    link: "https://medium.com/@gunasekaran9600/data-engineering-toy-project-6a3486d673d4"
}, {
    name: "Uber",
    icon: assets.food_delivery,
    description: "A food delivery application that allows users to browse restaurants, order food, and track their deliveries in real-time.",
    link: "https://delipvery-app-frontend.onrender.com"
}]




const ProjectCards = ({ item }) => {
    const handleClick = (e) => {
        window.open(e, "_blank", "noreferrer");

    }

    return (
        <div className="proj-card">
            <div className="proj-icon">
                <img src={item.icon} alt="" />
            </div>
            <div className="proj-title">{item.name}</div>
            <div className="proj-description">{item.description}</div>
            <button className="proj-link" onClick={() => handleClick(item.link)}>Click to view ↗</button>
        </div>

    )

}

const Projects = () => {


    const scrollRef = useRef(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const checkScroll = () => {
        const el = scrollRef.current;

        if (!el) return;

        setCanScrollLeft(el.scrollLeft > 0);
        setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 5);
    }

    useEffect(() => {
        checkScroll();
        const el = scrollRef.current;
        if (!el) return;

        el.addEventListener("scroll", checkScroll);
        return () => el.removeEventListener("scroll", checkScroll);
    }, []);




    const scroll = (direction) => {
        const container = scrollRef.current;

        const scrollAmount = 340;
        container.scrollBy({
            left: direction === "left" ? -scrollAmount : scrollAmount,
            behavior: "smooth"
        });


    };




    return (
        <div className='proj-container'>
            <h4 className="proj-heading">PROJECTS</h4>
            <button className="arrow1 left"
                disabled={!canScrollLeft}
                onClick={() => scroll("left")}

            > <FaChevronLeft /></button>
            <div className="proj-card-container" ref={scrollRef}>




                {projects.map((item, index) => (
                    <ProjectCards key={index} item={item} />
                ))}

            </div>
            <button className="arrow1 right"
                disabled={!canScrollRight}
                onClick={() => scroll("right")}

            ><FaChevronRight /></button>

        </div>
    )
}

export default Projects;
