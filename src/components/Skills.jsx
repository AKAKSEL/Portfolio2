import htmlIcon from '../assets/html5.png';
import cssIcon from '../assets/css3.png';
import jsIcon from '../assets/js.png';
import reactIcon from '../assets/react.png';
import tailwindIcon from '../assets/tailwind.png';
import bootstrapIcon from '../assets/bootstrap.png';
import phpIcon from '../assets/php.png';
import javaIcon from '../assets/java.png';
import mysqlIcon from '../assets/mysql.png';
import androidIcon from '../assets/androidstudio.png';

function Skills() {
  const skills = [
    { name: 'HTML', type: 'Frontend', icon: htmlIcon, border: 'border-html' },
    { name: 'CSS', type: 'Frontend', icon: cssIcon, border: 'border-css' },
    { name: 'JavaScript', type: 'Language', icon: jsIcon, border: 'border-js' },
    { name: 'React', type: 'Frontend', icon: reactIcon, border: 'border-react' },
    { name: 'Tailwind', type: 'CSS Framework', icon: tailwindIcon, border: 'border-tailwind' },
    { name: 'Bootstrap', type: 'CSS Framework', icon: bootstrapIcon, border: 'border-bootstrap' },
    { name: 'PHP', type: 'Backend', icon: phpIcon, border: 'border-php' },
    { name: 'Java', type: 'Language', icon: javaIcon, border: 'border-java' },
    { name: 'MySQL', type: 'Database', icon: mysqlIcon, border: 'border-mysql' },
    { name: 'Android Studio', type: 'Mobile', icon: androidIcon, border: 'border-android' }
  ];

  return (
    <section id="skills" className="section-wrapper">
      <h2 className="section-title">Technologies I Work With</h2>
      
      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <img src={skill.icon} alt={skill.name} className="skill-icon" />
            <div className="skill-name">{skill.name}</div>
            <div className="skill-type">{skill.type}</div>
            <div className={`skill-border ${skill.border}`}></div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
