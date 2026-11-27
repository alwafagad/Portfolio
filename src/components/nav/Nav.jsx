import React from 'react'
import './nav.css'
import { IoHomeOutline } from "react-icons/io5";
import { LuUserRound } from "react-icons/lu";
import { GoProjectSymlink } from "react-icons/go";
import { BiMessage } from "react-icons/bi";

import { useState } from 'react';


function Nav() {

  const [activeNav,setActiveNav]=useState("#")

  return (
    <nav>
      <a href="#home" className={activeNav==="#"?"active":""} onClick={()=>setActiveNav("#")}><IoHomeOutline /></a>
      <a href="#about" className={activeNav==="#about"?"active":""} onClick={()=>setActiveNav("#about")}><LuUserRound /></a>
      <a href="#projects" className={activeNav==="#projects"?"active":""} onClick={()=>setActiveNav("#projects")}><GoProjectSymlink /></a>
      <a href="#contact" className={activeNav==="#contact"?"active":""} onClick={()=>setActiveNav("#contact")}><BiMessage /></a>
    </nav>
  )
}

export default Nav