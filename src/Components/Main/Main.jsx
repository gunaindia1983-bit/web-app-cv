import React,{useState} from 'react'
import './Main.css';
import {assets} from '../../assets/assets'

const Main = () => {


      const [expanded, setExpanded] = useState(false);
    
      const clickHandler = () => {
        if (!expanded) {
          setExpanded(true);;
        }
        else {
          setExpanded(false);
        }
    
      }
  return (
    <div className="container">
         {/* ✅ MAIN CONTENT */}
      <main className="main">
        {/* ABOUT */}
        <section>
          <span className="tag">ABOUT</span>
          <p>

            Over ten years of experience is design, implementation and manitenance of
            Data Analytics, Data Science and Data warehousing projects.
            I am Alex Morgan, a passionate Web Designer & Developer
            residing in Berlin, Germany. My expertise lies at the
            intersection of visual design and technical implementation.
          </p>
          <br />
          <p>
            With over 5 years of experience in creating visually
            stunning and user-centric websites, I've honed my skills in
            both front-end and back-end development.
          </p>
        </section>

        {/* SKILLS */}
        <section>
          <span className="tag">SKILLS</span>

          <div className="chips">
            {[
              "Python",
              "SQL",
              "SAS",
              "QlikSense",
              "Web Design",
              "IBM DataStage",
              "Teradata",
              "Microsoft Azure",
              "Databricks",
              "IBM Cognos",
              "UI/UX Design",
              "Front-end development"

            ].map((item, i) => (
              <span key={i} className="chip">
                {item}
              </span>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section>
          <span className="tag">EXPERIENCE</span>
          <div className="exp-card">
            {/* <div className="logo green" /> */}
            <img src={assets.elg} alt="" className="exp-img-elg" />
            <div>
              <h3>Essex Lake Group</h3>
              <p>Data And Analytics Consultant</p>
            </div>
            <div className="exp-right">
              <span>Nov 2021  - Present</span>
              <details onToggle={clickHandler}>
                <summary>
                  {expanded ? 'V' : 'X'}
                </summary>
                <p className="exp-summ">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              </details>
              {/* <span> ▼ </span> */}
            </div>

          </div>


          <div className="exp-card">
            {/* <div className="logo blue" /> */}
            <img src={assets.Bell} alt="" className="exp-img-bell" />
            <div>
              <h4>Bell Canada</h4>
              <p>Business Intelligence Developer </p>
            </div>
            <span>Jun 2020 - Aug 2021</span>
            <details onToggle={clickHandler}>
              <summary>
                {expanded ? 'V' : 'X'}
              </summary>
              <div className="exp-card">
                <p className="exp-summ">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>

              </div>
            </details>
          </div>



          <div className="exp-card">
            <p className="exp-summ">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>

          </div>

          <div className="exp-card">
            {/* <div className="logo green" /> */}
            <img src={assets.bdo} alt="" className="exp-img-bdo" />
            <div>
              <h4>BDO Canada</h4>
              <p>Data And Analytics Consultant</p>
            </div>
            <span>Jun 2019 - Mar 2020</span>
          </div>


          <div className="exp-card">
            {/* <div className="logo green" /> */}
            <img src={assets.nebula} alt="" className="exp-img-nebula" />
            <div>
              <h4>Nebula Controls</h4>
              <p>Website Developer</p>
            </div>
            <span>Feb 2019 -  Apr 2019</span>
          </div>

          <div className="exp-card">
            {/* <div className="logo green" /> */}
            <img src={assets.Bell} alt="" className="exp-img-bell" />
            <div>
              <h4>Bell Canada</h4>
              <p>Data Engineer, Coop</p>
            </div>
            <span>May 2018 -  Dec 2018</span>
          </div>


          <div className="exp-card">
            {/* <div className="logo green" /> */}
            <img src={assets.lti} alt="" className="exp-img-lti" />
            <div>
              <h4>LTI Mindtree</h4>
              <p>Business Intelligence and </p>
              <p>Datawarehousing Developer</p>
            </div>
            <span>Jun 2014 - Aug 2017</span>
          </div>




        </section>

        <section>
          <span className="tag">TECH STACK</span>
          <div className="tech-logo">
            <img src={assets.Azure} alt="" className="" />
            <img src={assets.IBM_DataStage} alt="" className="" />
            <img src={assets.PythonEmblem} alt="" className="" />
            <img src={assets.Qlik} alt="" className="" />
            <img src={assets.SAS} alt="" className="" />
            <img src={assets.databricks} alt="" className="" />
            <img src={assets.react} alt="" className="" />
            <img src={assets.sql} alt="" className="" />
          </div>

        </section>



        {/* EXTRA CONTENT to demonstrate scroll */}
        <section>
          <span className="tag">PROJECTS</span>
          <div className="project-card">

            <br />
            <div className="card-1">

              <img src={assets.waterloo} alt="" />
              <h4 className="">Slate</h4>
              <p>
                A sleek and responsive landing page designed for
                modern startups to showcase their products effectively.
              </p>
            </div>

          </div>
        </section>
      </main>
      
    </div>
  )
}

export default Main
