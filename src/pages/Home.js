import React from 'react';
import { motion } from 'framer-motion';
import profileImg from '../assets/hansika.png';

const skills = ['C', 'C++', 'Python', 'Java', 'Matlab', 'Data Analysis', 'Visualization'];
const interests = [
  'Artificial Intelligence and robotics',
  'Applied data analysis and forecasting',
  'Creative design and visual storytelling',
  'Community work and student activities'
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay }
  })
};

function Home() {
  return (
    <div className="page-container">
      <section className="hero-section">
        <motion.div
          className="hero-copy glass-card"
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
        >
          <span className="eyebrow">Portfolio / Developer Profile</span>
          <h1>Hi, I’m Hansika Tadiboyina.</h1>
          <p className="hero-text">
            I am a Computer Science student at Mahindra University with interests in data analysis,
            forecasting, AI-related learning, and practical software projects. I enjoy combining
            analytical thinking with creativity, whether that is through coding, drawing, or building
            polished digital work.
          </p>

          <div className="hero-actions">
            <a href="#/projects" className="primary-btn">Explore Projects</a>
            <a href="/Hansika_Tadiboyina_Resume.pdf" className="secondary-btn" download>
              Download Resume
            </a>
          </div>

          <div className="contact-strip">
            <span>📞 9949323456</span>
            <span>✉ tadiboyinahansika18@gmail.com</span>
            <span>🎓 se23uari076@mahindrauniversity.edu.in</span>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual glass-card"
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.12}
        >
          <div className="avatar-ring">
            <img src={profileImg} alt="Hansika Tadiboyina" className="profile-pic" />
          </div>
          <div className="mini-panel">
            <p className="mini-label">GitHub</p>
            <a href="https://github.com/Hansika-ux" target="_blank" rel="noreferrer">
              github.com/Hansika-ux
            </a>
          </div>
          <div className="mini-stats">
            <div>
              <strong>3</strong>
              <span>Public Repos</span>
            </div>
            <div>
              <strong>B.Tech</strong>
              <span>CSE</span>
            </div>
            <div>
              <strong>AI/ML</strong>
              <span>Interest</span>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="feature-grid">
        <motion.article className="glass-card info-card" variants={fadeUp} initial="hidden" animate="show" custom={0.05}>
          <h2>About Me</h2>
          <p>
            I am currently pursuing a Bachelor of Technology in Computer Science Engineering at
            Mahindra University. My background includes coursework in operating systems and database
            management systems, and I have practical exposure to data analysis through academic work
            and training.
          </p>
        </motion.article>

        <motion.article className="glass-card info-card" variants={fadeUp} initial="hidden" animate="show" custom={0.1}>
          <h2>Research Interests</h2>
          <ul className="clean-list">
            {interests.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </motion.article>

        <motion.article className="glass-card info-card" variants={fadeUp} initial="hidden" animate="show" custom={0.15}>
          <h2>Personal Details</h2>
          <div className="detail-list">
            <p><strong>Name:</strong> Hansika Tadiboyina</p>
            <p><strong>Phone:</strong> 9949323456</p>
            <p><strong>Personal Email:</strong> tadiboyinahansika18@gmail.com</p>
            <p><strong>College Email:</strong> se23uari076@mahindrauniversity.edu.in</p>
            <p>
              <strong>GitHub:</strong>{' '}
              <a href="https://github.com/Hansika-ux" target="_blank" rel="noreferrer">
                Hansika-ux
              </a>
            </p>
          </div>
        </motion.article>

        <motion.article className="glass-card info-card" variants={fadeUp} initial="hidden" animate="show" custom={0.2}>
          <h2>Skills</h2>
          <div className="skills-list">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </motion.article>
      </section>
    </div>
  );
}

export default Home;
