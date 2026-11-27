import React from "react";
import { FaFacebook } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";
import { FaTelegram } from "react-icons/fa";

function HomeSocials() {
  return (
    <div className='home-socials'>
      <a href='https://www.facebook.com/alwafagad169' target='_blank'><FaFacebook /></a>
      <a href='https://github.com/wragab169-cpu' target='_blank'><FaGithub /></a>
      <a href='https://t.me/alwafagad' target='_blank'><FaTelegram /></a>
    </div>
  );
}

export default HomeSocials;
