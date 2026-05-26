import { User, Mail, MapPin, CheckCircle2 } from 'lucide-react';

function About() {
  return (
    <section id="about" className="section-wrapper">
      <h2 className="section-title">About Me</h2>

      <div className="about-grid">
        <div>
          <p className="about-text">
            I am a passionate web developer dedicated to building responsive, high-performance, and user-friendly web applications. I enjoy solving complex problems, writing clean, maintainable code, and designing modern user interfaces that offer seamless digital experiences.
          </p>
          <p className="about-text">
            During my internship as a Web Developer for the Municipality of Calape, I had the privilege of contributing to the design and development of local government digital systems. This hands-on experience honed my technical skills and reinforced my ability to build secure, reliable, and functional applications that address real-world community and operational challenges.
          </p>
        </div>

        <div className="about-card">
          <div className="about-item">
            <div className="about-icon"><User size={20} /></div>
            <div className="about-details">
              <span className="about-label">Name</span>
              <span className="about-value">Axl Tag-at</span>
            </div>
          </div>
          <div className="about-item">
            <div className="about-icon"><Mail size={20} /></div>
            <div className="about-details">
              <span className="about-label">Email</span>
              <span className="about-value">axltagat7@gmail.com</span>
            </div>
          </div>
          <div className="about-item">
            <div className="about-icon"><MapPin size={20} /></div>
            <div className="about-details">
              <span className="about-label">Location</span>
              <span className="about-value">Calape,Bohol, Philippines</span>
            </div>
          </div>
          <div className="about-item">
            <div className="about-icon"><CheckCircle2 size={20} color="#10b981" /></div>
            <div className="about-details">
              <span className="about-label">Availability</span>
              <span className="about-value">Part-time (6-7 hours/day)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
