import React from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '../CSS/Skills.css'
import img1 from '../assets/Certificate/img (1).jpg';
import img2 from '../assets/Certificate/img (2).jpg';
import img3 from '../assets/Certificate/img (3).jpg';
import img4 from '../assets/Certificate/img (4).jpg';
import img5 from '../assets/Certificate/img (5).jpg';
import img6 from '../assets/Certificate/img (6).jpg';
import img7 from '../assets/Certificate/img (7).jpg';
import img8 from '../assets/Certificate/img (8).jpg';
import img9 from '../assets/Certificate/img (9).jpg';

const Skills = () => {
  return (
    <div className="SkillAndCertificate">
      
      {/* Technical Skills */}
      <div className="Skills">
        <h2>Technical Skills</h2>

        <h3>Programming Languages</h3>
        <ul>
          <li><i className="fab fa-java"></i> Java</li>
          <li><i className="fab fa-python"></i> Python</li>
        </ul>

        <h3>Database</h3>
        <ul>
          <li><i className="fas fa-database"></i> SQL</li>
        </ul>

        <h3>Web Technologies</h3>
        <ul>
          <li><i className="fab fa-html5"></i> HTML</li>
          <li><i className="fab fa-css3-alt"></i> CSS</li>
          <li><i className="fab fa-js"></i> JavaScript</li>
        </ul>

        <h3>Frameworks & Libraries</h3>
        <ul>
          <li><i className="fab fa-bootstrap"></i> Bootstrap</li>
          <li><i className="fab fa-react"></i> React</li>
          <li><i className="fab fa-node-js"></i> Node.js</li>
          <li>Spring Boot</li>
          <li>Spring</li>
          <li>Hibernate</li>
        </ul>

        <h3>Tools & Technologies</h3>
        <ul>
          <li>JDBC</li>
          <li>Maven</li>
          <li>Postman</li>
          <li>REST API</li>
        </ul>
      </div>

      {/* Soft Skills */}
      <div className="Soft_Skills">
        <h2>Soft Skills</h2>
        <ul>
          <li>Team Player</li>
          <li>Communication</li>
          <li>Optimistic</li>
          <li>Problem Solving</li>
          <li>Smart Worker</li>
        </ul>
      </div>

      {/* Certificates */}
      <div className="Certificate">
        <h2>Certificates</h2>
        <img src={img5} alt="Certificate 5" />
        <img src={img6} alt="Certificate 6" />
        <img src={img7} alt="Certificate 7" />
        <img src={img8} alt="Certificate 8" />
        <img src={img4} alt="Certificate 4" />
        <img src={img1} alt="Certificate 1" />
        <img src={img2} alt="Certificate 2" />
        <img src={img3} alt="Certificate 3" />
        <img src={img9} alt="Certificate 9" />
      </div>
    </div>
  );
};

export default Skills;
