import { Layout, Smartphone, Code2, Database, Terminal, FileJson, Layers, FileCode2, Globe, Braces } from 'lucide-react';

function Skills() {
  const skills = [
    { name: 'HTML', type: 'Frontend', icon: <Globe className="skill-icon" size={40} color="#E34F26" />, border: 'border-html' },
    { name: 'CSS', type: 'Frontend', icon: <Layers className="skill-icon" size={40} color="#1572B6" />, border: 'border-css' },
    { name: 'JavaScript', type: 'Language', icon: <FileJson className="skill-icon" size={40} color="#F7DF1E" />, border: 'border-js' },
    { name: 'React', type: 'Frontend', icon: <Layout className="skill-icon" size={40} color="#61DAFB" />, border: 'border-react' },
    { name: 'Tailwind', type: 'CSS Framework', icon: <FileCode2 className="skill-icon" size={40} color="#38B2AC" />, border: 'border-tailwind' },
    { name: 'Bootstrap', type: 'CSS Framework', icon: <Code2 className="skill-icon" size={40} color="#7952B3" />, border: 'border-bootstrap' },
    { name: 'PHP', type: 'Backend', icon: <Terminal className="skill-icon" size={40} color="#777BB4" />, border: 'border-php' },
    { name: 'Java', type: 'Language', icon: <Braces className="skill-icon" size={40} color="#007396" />, border: 'border-java' },
    { name: 'MySQL', type: 'Database', icon: <Database className="skill-icon" size={40} color="#4479A1" />, border: 'border-mysql' },
    { name: 'Android Studio', type: 'Mobile', icon: <Smartphone className="skill-icon" size={40} color="#3DDC84" />, border: 'border-android' }
  ];

  return (
    <section id="skills" className="section-wrapper">
      <h2 className="section-title">Technologies I Work With</h2>
      
      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            {skill.icon}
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
