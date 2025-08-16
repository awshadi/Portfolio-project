import React from 'react'
import './Hero.css'
import profile from '../../assets/pro.jpg'
import AnchorLink from 'react-anchor-link-smooth-scroll'

const Hero = () => {
  return (
    <div className='hero'>
        <img src={profile} alt="Round"/>
        <h1>{""}
          <span>I'm Awshadi, </span> Undergraduate Software Developer</h1>
           <p>I am a undergraduate Software Engineering student with a strong interest
        in full-stack development, mobile apps, and cloud technologies. I have
        hands-on experience with React, Flutter, Firebase,My sql, and Java, and I’m
        constantly learning to improve my development skills and build impactful
        digital solutions. </p>
           <div className="hero-action">
           <div className="hero-connect">
            <AnchorLink className='anchor-link' offset={50} href='#contact'>Connect With Me</AnchorLink></div>
            <a href='./Awshadi Cv.pdf' download="Awshadi_resume.pdf">
           <div className="hero-resume">My resume</div></a>
      </div>
    </div>
  )
}

export default Hero
