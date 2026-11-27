import React from "react";
import "./contact.css";
import { MdOutlineEmail } from "react-icons/md";
import { MdOutlineWhatsapp } from "react-icons/md";
import { RiMessengerLine } from "react-icons/ri";

const contactData = [
  {
    id: 1,
    icon: <MdOutlineEmail />,
    title: "Email",
    info: "wragab169@gmail.com",
    link: "mailto:wragab169@gmail.com",
  },
  {
    id: 2,
    icon: <MdOutlineWhatsapp />,
    title: "Whatsapp",
    info: "alwafagad",
    link: "http://wa.me/alwafagad",
  },
  {
    id: 3,
    icon: <RiMessengerLine />,
    title: "Messenger",
    info: "alwafagad169",
    link: "http://m.me/alwafagad169",
  },
];

function Contact() {
  return (
    <section className='contact' id='contact'>
      <div className='top-section'>
        <h5>Get in touch</h5>
        <h2>Contact Me</h2>
      </div>

      <div className='container contact-container'>
        <div className='contact-options'>
          {contactData.map(({ id, icon, title, info, link }) => (
            <article key={id} className='contact-option'>
              {icon}
              <h4>{title}</h4>
              <h5>{info}</h5>
              <a href={link} target='blank'>
                Send Massage
              </a>
            </article>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.target.reset();
            e.preventDefault();
          }}>
          <input type='text' placeholder='Full Name' name='name' />
          <input type='email' placeholder='Your Email' name='email' />
          <textarea
            rows={10}
            placeholder='Enter Your Massage'
            name=''
            id=''></textarea>
          <button className='btn btn-primary'>Send Massage</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
