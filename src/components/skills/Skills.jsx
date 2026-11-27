import React from "react";
import "./skills.css";
import Figma from "../../assets/figma.svg";
import CSS from "../../assets/css3.svg";
import JS from "../../assets/javascript.svg";
import ReactJS from "../../assets/react.svg";
import NodeJS from "../../assets/nodejs.svg";
import WP from "../../assets/WordPress.svg";

const SkillsData = [
  {
    id: 1,
    image: CSS,
    title: "CSS",
    desc: "User Interface",
  },
  {
    id: 2,
    image: JS,
    title: "JavaScript",
    desc: "Interaction",
  },
  {
    id: 3,
    image: ReactJS,
    title: "React",
    desc: "Library",
  },
  {
    id: 4,
    image: Figma,
    title: "Figma",
    desc: "Design Tool",
  },
  {
    id: 5,
    image: NodeJS,
    title: "Node",
    desc: "Environment",
  },
  {
    id: 6,
    image: WP,
    title: "WordPress",
    desc: "CMS",
  },
];

function Skills() {
  return (
    <section className='skills'>
      <div className='top-section'>
        <h5>What Skills I Have</h5>
        <h2>My Experience</h2>
      </div>

      <div className='container skills-container'>
        {SkillsData.map(({ id, image, title, desc }) => (
          <article key={id} className='card-skill'>
            <div className='icon'>
              <img src={image} alt='' />
            </div>

            <div className='content'>
              <h4>{title}</h4>
              <p className='text-light'>{desc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;
