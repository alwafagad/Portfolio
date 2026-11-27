import React from "react";
import "./about.css";
import ImageMe from "../../assets/me-about.jpg";
import { FaAward } from "react-icons/fa";
import { FaUsers } from "react-icons/fa6";
import { VscFolderLibrary } from "react-icons/vsc";

function About() {
  return (
    <section className='about' id='about'>
      <div className='top-section'>
        <h5>Get To Know</h5>
        <h2>About Me</h2>
      </div>

      <div className='container about-container'>
        <div className='about-me'>
          <div className='about-me-img'>
            <img src={ImageMe} alt='' />
          </div>
        </div>

        <div className='about-content'>
          <div className='about-cards'>
            <div className='about-card'>
              <FaAward className="about-icon"/>
              <h5>Experience</h5>
              <small>3+ years working</small>
            </div>

            <div className='about-card'>
              <FaUsers className="about-icon"/>
              <h5>Clients</h5>
              <small>200+ worldwide</small>
            </div>

            <div className='about-card'>
              <VscFolderLibrary className="about-icon"/>
              <h5>Projects</h5>
              <small>80+ Completed</small>
            </div>
          </div>

          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Itaque
            repellat minus nostrum impedit qui, veritatis autem in dolorum
            nulla, magni possimus, consequatur sapiente aut? Ut fugiat sapiente
            quo repellendus quae.
          </p>

          <a href="#contact" className="btn btn-primary">Let's talk</a>
        </div>
      </div>
    </section>
  );
}

export default About;
