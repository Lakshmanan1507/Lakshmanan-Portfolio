import React, { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import "../CSS/About.css";

const About = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        className={`about-section ${isVisible ? "visible" : ""}`}
      >
        <h1 className="about-title">About Me</h1>

        <p className="about-text">
          I’m <strong>Lakshmanan C</strong>, a passionate technology enthusiast and recent
          <strong> B.Tech (IT) graduate</strong> from VSB Engineering College, Karur, with a strong
          foundation in <strong>Java development, SQL programming</strong>, and web technologies
          like <strong>HTML, CSS, Bootstrap,</strong> and <strong>JavaScript</strong>.
        </p>

        <p className="about-text">
          During my academic journey, I developed multiple projects, including an{" "}
          <strong>ATM simulation system</strong>, a <strong>responsive personal portfolio</strong>,
          and a <strong>course registration system</strong>, <strong>Job Portal System</strong>{" "}
          which enhanced my problem-solving skills and technical expertise. I also completed a{" "}
          <strong>web designing internship</strong> at Nexgen Technologies, Pondicherry, where I
          refined my design and development skills.
        </p>

        <p className="about-text">
          Currently, I am expanding my expertise in <strong>Spring Boot</strong>,{" "}
          <strong>React.js</strong>, and <strong>full-stack Java development</strong>, aiming to
          build applications that combine great functionality with excellent user experience. My
          goal is to become a proficient full-stack developer and contribute to impactful projects
          in the tech industry.
        </p>

        <p className="about-text">
          Outside of coding, I enjoy exploring Tamil literature, reading inspiring books like{" "}
          <em>Atomic Habits</em>, and keeping up with emerging technology trends.
        </p>

        <p className="about-final">
          Feel free to explore my work and connect with me for collaboration opportunities.
        </p>

        <div className="about-button-container">
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSf-3K5LFOMhh6mkju4nLmfUl8obJClsyaZ8yGYuurRdCGzZig/viewform?usp=dialog"
            target="_blank"
            rel="noopener noreferrer"
            className="about-button"
          >
            Contact
          </a>
        </div>
      </section>

      <footer className="footer">
        <p className="footer-text">
          &copy; {new Date().getFullYear()} Lakshmanan C. All rights reserved.
        </p>
        <div className="footer-icons">
          <a
            href="https://github.com/Lakshmanan1507"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/lakshmanan15072004/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin /> LinkedIn
          </a>
          <a
            href="https://www.instagram.com/_lakshman__zx/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram /> Instagram
          </a>
        </div>
      </footer>
    </>
  );
};

export default About;
