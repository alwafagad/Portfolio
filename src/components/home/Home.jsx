import React from "react";
import "./home.css";
import Me from "../../assets/me.png";
import CV from "../../../public/CV.pdf";
import HomeSocials from "./HomeSocials";

function home() {
  return (
    <div className='home' id='home'>
      <div className='container home-container'>
        <div className='home-content'>
          <h4>Hello, I'm</h4>
          <h1>Alwafa Gad</h1>
          <h4>Full-Stack Developer</h4>
          <div className='btns'>
            <a href={CV} download target='blank' className='btn'>
              Download CV
            </a>
            <a href='#contact' className='btn btn-primary'>
              Let's talk
            </a>
          </div>
        </div>
        <div className='me'>
          <img src={Me} alt='' />
        </div>
        <a href='#about' className='scroll-dawn'>
          Scroll Down
        </a>
        <HomeSocials />
      </div>
    </div>
  );
}

export default home;
