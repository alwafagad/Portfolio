import React from "react";
import "./nav.css";
import { IoHomeOutline } from "react-icons/io5";
import { LuUserRound } from "react-icons/lu";
import { GoProjectSymlink } from "react-icons/go";
import { BiMessage } from "react-icons/bi";

import { useState } from "react";

function Nav() {
  const [activeNav, setActiveNav] = useState("#home");
  const links = [
    {
      id: "home",
      icon: <IoHomeOutline />,
      link: "#home",
    },
    { id: "about",
      icon: <LuUserRound />,
      link: "#about" },
    {
      id: "projects",
      icon: <GoProjectSymlink />,
      link: "#projects",
    },
    {
      id: "contact",
      icon: <BiMessage />,
      link: "#contact",
    },
  ];

  return (
    <nav>
      {links.map(({id, icon, link}) => (
        <a
          key={id}
          href={link}
          className={activeNav === link ? "active" : ""}
          onClick={() => setActiveNav(link)}>
          {icon}
        </a>
      ))}
    </nav>
  );
}

export default Nav;
