import React from 'react';
import '../CSS/Project.css'

const Project = () => {
  return (
    <div className="Project_Container">

      {/* Responsive Personal Portfolio */}
      <div className="Portfolio">
        <h2>Responsive Personal Portfolio</h2>
        <h3>Description:</h3>
        <p>
          A personal portfolio website created to highlight my skills, showcase my projects, and provide contact information in a professional and interactive layout. The website is fully responsive, delivering an optimal viewing experience across desktops, tablets, and mobile devices.
        </p>
        <h3>Technologies Used & Usage:</h3>
        <ul>
          <li>HTML5 – Structure and semantic layout.</li>
          <li>CSS3 – Styling, animations, responsive adjustments.</li>
          <li>Bootstrap – Grid system, responsive components.</li>
          <li>JavaScript – Form validation, smooth scrolling, interactivity.</li>
          <li>React.js – Component-based UI, dynamic rendering.</li>
        </ul>
        <h3>Features:</h3>
        <ul>
          <li>Fully responsive design.</li>
          <li>Smooth scrolling navigation.</li>
          <li>Interactive UI with animations and hover effects.</li>
          <li>Form validation for accurate input.</li>
        </ul>
      </div>

      {/* Course Registration System */}
      <div className="Course_Registration_System">
        <h2>Course Registration System</h2>
        <h3>Description:</h3>
        <p>
          A web-based platform that allows students to browse available courses, register for new ones, and view their enrolled courses.
        </p>
        <h3>Technologies Used & Usage:</h3>
        <ul>
          <li>HTML5 – Page structure for forms and listings.</li>
          <li>CSS3 – Styling for forms and tables.</li>
          <li>JavaScript – Real-time form validation, dynamic updates.</li>
          <li>Spring Boot – Backend API, request handling.</li>
          <li>Hibernate (JPA) – ORM for database mapping.</li>
          <li>MySQL – Stores course and enrollment data.</li>
        </ul>
        <h3>Features:</h3>
        <ul>
          <li>Course browsing and detailed view.</li>
          <li>Real-time validation with error alerts.</li>
          <li>REST APIs for course management.</li>
          <li>Persistent storage in MySQL database.</li>
        </ul>
      </div>

      {/* ATM Simulation System */}
      <div className="ATM_Simulation_System">
        <h2>ATM Simulation System</h2>
        <h3>Description:</h3>
        <p>
          A console-based Java application simulating ATM operations such as withdrawal, deposit, and balance checking.
        </p>
        <h3>Technologies Used & Usage:</h3>
        <ul>
          <li>Java – Core transaction logic.</li>
          <li>Java Collections – Data storage in HashMaps.</li>
          <li>OOP Concepts – Encapsulation and modularity.</li>
        </ul>
        <h3>Features:</h3>
        <ul>
          <li>PIN verification system.</li>
          <li>Deposit, withdraw, balance check options.</li>
          <li>Error handling for insufficient funds.</li>
        </ul>
      </div>

      {/* Job Portal Platform */}
      <div className="Job_Portal_platform">
        <h2>Job Portal Platform</h2>
        <h3>Description:</h3>
        <p>
          A web platform for job seekers and college students to upload resumes, browse job listings, and apply for positions. Employers can post jobs and manage applications.
        </p>
        <h3>Technologies Used & Usage:</h3>
        <ul>
          <li>HTML5 – Structure for job listings, forms, dashboards.</li>
          <li>CSS3 – Styling for job cards, responsive layouts.</li>
          <li>Bootstrap – Pre-built responsive grid system and UI components.</li>
          <li>React.js – Interactive and dynamic job listings, dashboards.</li>
          <li>Hibernate – ORM for Java to interact with MySQL.</li>
          <li>JavaScript – Form validation, search, and filtering.</li>
          <li>Spring Boot – Backend framework for job posting, authentication.</li>
          <li>MySQL – Database for jobs, applications, and user profiles.</li>
        </ul>
        <h3>Features:</h3>
        <ul>
          <li>Resume upload and secure storage.</li>
          <li>Job search with location/role/category filters.</li>
          <li>Employer dashboard to manage postings and applicants.</li>
          <li>Secure role-based login for users and employers.</li>
        </ul>
      </div>

    </div>
  );
};

export default Project;
