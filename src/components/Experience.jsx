import { motion } from 'framer-motion';
import { experience } from '../data/content';
import './Experience.css';

const ExperienceCard = ({ job, index, isLast }) => (
  <motion.div
    className="experience-card"
    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.2 }}
  >
    <div className="experience-card__timeline">
      <div className="experience-card__dot"></div>
      {!isLast && <div className="experience-card__line"></div>}
    </div>

    <div className="experience-card__content card">
      <div className="experience-card__header">
        <div>
          <h3 className="experience-card__role">{job.role}</h3>
          <p className="experience-card__company">{job.company}</p>
        </div>
        <div className="experience-card__meta">
          <span className="experience-card__period">{job.period}</span>
          <span className="experience-card__location">{job.location}</span>
        </div>
      </div>

      <p className="experience-card__description">{job.description}</p>

      <ul className="experience-card__responsibilities">
        {job.responsibilities.map((item, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.3 + i * 0.1 }}
          >
            {item}
          </motion.li>
        ))}
      </ul>
    </div>
  </motion.div>
);

const Experience = () => {
  return (
    <section id="experience" className="experience section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Work Experience
        </motion.h2>

        <div className="experience__timeline">
          {experience.map((job, index) => (
            <ExperienceCard
              key={job.id}
              job={job}
              index={index}
              isLast={index === experience.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
