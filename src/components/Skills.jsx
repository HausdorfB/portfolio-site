import { motion } from 'framer-motion';
import { skills } from '../data/content';
import './Skills.css';

const SkillBar = ({ name, level, delay }) => (
  <motion.div
    className="skill-bar"
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay }}
  >
    <div className="skill-bar__header">
      <span className="skill-bar__name">{name}</span>
      <span className="skill-bar__level">{level}%</span>
    </div>
    <div className="skill-bar__track">
      <motion.div
        className="skill-bar__fill"
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: delay + 0.2 }}
      />
    </div>
  </motion.div>
);

const SkillTag = ({ name, delay }) => (
  <motion.span
    className="skill-tag"
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.3, delay }}
  >
    {name}
  </motion.span>
);

const Skills = () => {
  return (
    <section id="skills" className="skills section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Skills & Expertise
        </motion.h2>

        <div className="skills__grid">
          <motion.div
            className="skills__category card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="skills__category-title">Languages</h3>
            <div className="skills__bars">
              {skills.languages.map((skill, index) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={index * 0.05}
                />
              ))}
            </div>
          </motion.div>

          <motion.div
            className="skills__category card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="skills__category-title">Frameworks & Tools</h3>
            <div className="skills__bars">
              {skills.frameworks.map((skill, index) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={index * 0.05}
                />
              ))}
            </div>
          </motion.div>

          <motion.div
            className="skills__category card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="skills__category-title">Cloud & Databases</h3>
            <div className="skills__bars">
              {skills.cloud.map((skill, index) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={index * 0.05}
                />
              ))}
            </div>
          </motion.div>

          <motion.div
            className="skills__category card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h3 className="skills__category-title">Methodologies</h3>
            <div className="skills__tags">
              {skills.methodologies.map((skill, index) => (
                <SkillTag key={skill} name={skill} delay={index * 0.05} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
