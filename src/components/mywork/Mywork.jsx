import React from 'react';
import './Mywork.css';
import mywork_data from '../../assets/mywork_data';
import arrow_icon from '../../assets/arrow_icon.svg';

const Mywork = () => {
  return (
    <div className='mywork' id="work">
      <div className='mywork-title'>
        <h1>My Latest Works</h1>
      </div>
      <div className='mywork-container'>
        {mywork_data.map((work, index) => (
          <img 
            key={index} 
            src={work.w_img} 
            alt={work.w_name} 
          
          />
        ))}
      </div>
      <div className='mywork-showmore'>
        <p>Show more</p>
        <img src={arrow_icon} alt='arrow icon' />
      </div>
    </div>
  );
};

export default Mywork;