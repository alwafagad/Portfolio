import React from "react";
import "./projects.css";
import HCJ1 from "../../assets/HCJ1.png";
import IMG1 from "../../assets/portfolio1.jpg";
import IMG2 from "../../assets/portfolio2.jpg";
import IMG3 from "../../assets/portfolio3.jpg";
import IMG4 from "../../assets/portfolio4.jpg";
import IMG5 from "../../assets/portfolio5.png";
import IMG6 from "../../assets/portfolio6.jpg";

const portfolioData = [
  {
    id: 1,
    image: HCJ1,
    title: "Template_HCJ",
    github: "https://alwafagad.github.io/Template_HCJ",
    demo: "https://alwafagad.github.io/Template_HCJ",
  },
];

function Projects() {
  return (
    <section className='projects' id='projects'>
      <div className='top-section'>
        <h5>Selected Work</h5>
        <h2>Projects</h2>
      </div>

      <div className='container projects-container'>
        {portfolioData.map(({ id, image, title, github, demo }) => (
          <article key={id} className='portfolio-item'>
            <div className='portfolio-item-img'>
              <img src={image} alt='' />
            </div>

            <h3>{title}</h3>

            <div className='portfolio-item-btns'>
              <a href={github} target='blank' className='btn'>
                Github
              </a>
              <a href={demo} target='blank' className='btn btn-primary'>
                Live Demo
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
