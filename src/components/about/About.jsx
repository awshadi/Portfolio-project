import React from 'react'
import './About.css'
import profile from '../../assets/profile.jpg'

const About = () => {
  return (
    <div id='about'className='about'>
        <div className="about-title">
            <h1>About me</h1>
            <img src="" alt="" />
        </div>
<div className='about-sections'>
    <div className='about-left'>
    <img src={profile} alt=""/>
    </div>
    <div className='about-right'>
        <div className='about-para'>
            <p>I am an enthusiastic and detail-oriented undergraduate pursuing a Bachelor’s Degree in Software Engineering at the National Institute of Business Management. I have a strong foundation in programming, system design, and software development, with hands-on experience in technologies like React, Java, Flutter, and microservices architecture. I enjoy building practical and impactful solutions, from mobile apps to web platforms, and I’m passionate about turning ideas into functional products. </p>
      <div/>
      <div className='about-skills'> 
        <div className='about-skill'><p>HTML & CSS</p> <hr style={{width:"50%"}}/></div>
        <div className='about-skill'><p>React JS</p> <hr style={{width:"50%"}}/></div>
        <div className='about-skill'><p>Java</p> <hr style={{width:"60%"}}/></div>
        <div className='about-skill'><p>Vue js</p> <hr style={{width:"50%"}}/></div>
        <div className='about-skill'><p>JavaScript</p> <hr style={{width:"40%"}}/></div>
      </div>
    </div>

    </div>
   </div>
   <div className='about-education'>
    <div className='about-edu'>
    <h1>Bsc Hons software Engineering</h1>
    <p>NIBM</p></div>
<hr/>
<div className='about-edu'>
    <h1>MR/Telijjavila Central college</h1>
    <p>GCE O/L</p>

   </div>
   <hr/>
<div className='about-edu'>
    <h1>MR/Telijjavila Central college</h1>
    <p>GCE A/L</p>

   </div>
 </div>
 </div>
  )
}

export default About
