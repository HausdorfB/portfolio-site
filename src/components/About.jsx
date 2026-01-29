import { motion } from 'framer-motion';
import { aboutContent, education } from '../data/content';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          About Me
        </motion.h2>

        <div className="about__content">
          <motion.div
            className="about__image-container"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <img
              src="/profile.png"
              alt="Brett Hausdorf"
              className="about__image"
            />
            <div className="about__image-decoration"></div>
          </motion.div>

          <motion.div
            className="about__text"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {aboutContent.bio.split('\n\n').map((paragraph, index) => (
              <p key={index} className="about__paragraph">
                {paragraph.trim()}
              </p>
            ))}

            <div className="about__highlights">
              {aboutContent.highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  className="about__highlight"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                >
                  <span className="about__highlight-icon">&#10003;</span>
                  {highlight}
                </motion.div>
              ))}
            </div>

            <div className="about__education">
              <h3 className="about__education-title">Education</h3>
              <p className="about__education-degree">{education.degree}</p>
              <p className="about__education-school">
                {education.school}, {education.location}
              </p>
              <p className="about__education-date">Graduated {education.graduated}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
