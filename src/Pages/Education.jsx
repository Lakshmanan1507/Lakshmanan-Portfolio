import React from 'react'
import vsblogo from '../assets/VSB-Karur.png'
import tahsslogo from '../assets/TAHSS.jpg'
import govtlogo from '../assets/TamilNadu_Logo.png'
import '../CSS/Education.css'

const Education = () => {
  return (
    <div>
    <div className="detail-container">
  <div className="education-item">
    <img src={vsblogo} alt="VSB" />
    <div>
      <h2>V S B Engineering College - Karur</h2>
      <h3>Bachelor of Technology - Information Technology</h3>
      <h4>CGPA - 7.6</h4>
      <p>2021 - 2025</p>
    </div>
  </div>

  <div className="education-item">
    <img src={tahsslogo} alt="TAHSS" />
    <div>
      <h2>TAHSS</h2>
      <h3>Higher Secondary Certificate - Computer Science</h3>
      <h4>Percentage - 76%</h4>
      <p>2020 - 2021</p>
    </div>
  </div>

  <div className="education-item">
    <img src={govtlogo} alt="Govt High School" />
    <div>
      <h2>Govt. High School</h2>
      <h3>Secondary School Leaving Certificate</h3>
      <h4>Percentage - 65%</h4>
      <p>2018 - 2019</p>
    </div>
  </div>
</div>
    </div>
  )
}

export default Education
