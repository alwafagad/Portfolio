import React from "react";
import { FaFacebook } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";
import { FaTelegram } from "react-icons/fa";

function HomeSocials() {
  return (
    <div className='home-socials'>
      <a href='#' target='_blank'><FaFacebook /></a>
      <a href='#' target='_blank'><FaGithub /></a>
      <a href='#' target='_blank'><FaTelegram /></a>
    </div>
  );
}

export default HomeSocials;
