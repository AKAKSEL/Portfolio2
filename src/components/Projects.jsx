import brgyImg from '../assets/brgy.png';
import calapeImg from '../assets/calape.png';
import { ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function Projects() {
  const [showAll, setShowAll] = useState(false);

  const featuredProjects = [
    {
      title: 'SmartLocal',
      desc: 'SmartLocal is an integrated barangay information and services system designed to improve accessibility, efficiency, and transparency in local governance.',
      image: <img src={brgyImg} alt="SmartLocal" style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '8px' }} />,
      tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      link: 'https://smartlocal.calapebohol.com'
    },
    {
      title: 'Waterworks Management System',
      desc: 'A comprehensive water billing and management system developed specifically for LGU operations.',
      image: <img src={calapeImg} alt="Waterworks" style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '8px' }} />,
      tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'Firebase'],
      link: 'https://waterworks.calapebohol.com/'
    },
    {
      title: 'DTR Management System',
      desc: 'A Daily Time Record (DTR) management system to streamline employee attendance tracking for LGUs.',
      image: <img src={calapeImg} alt="DTR" style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '8px' }} />,
      tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'Bootstrap'],
      link: 'https://hr.calapebohol.com/'
    }
  ];

  const academicProjects = [
    {
      title: 'Movie Ticketing System',
      desc: 'A desktop application for managing movie ticket reservations and seating arrangements.',
      mockText: 'Movie Ticket',
      tags: ['Java GUI', 'Java', 'MySQL']
    },

    {
      title: 'Traffic Sign Detector App',
      desc: 'A mobile application utilizing machine learning with TensorFlow to accurately detect and classify road traffic signs.',
      mockText: 'Traffic Sign AI',
      tags: ['Java', 'Android Studio', 'Machine Learning', 'TensorFlow', 'MySQL']
    },
    {
      title: 'Bike Classifier App',
      desc: 'An Android application that uses machine learning with TensorFlow to identify and classify different types of bicycles.',
      mockText: 'Bike AI',
      tags: ['Java', 'Android Studio', 'Machine Learning', 'TensorFlow', 'MySQL']
    },
    {
      title: 'Snack Ordering App',
      desc: 'A mobile application for browsing menus and ordering snacks with integrated database management.',
      mockText: 'Snack Order',
      tags: ['Java', 'Android Studio', 'MySQL']
    }
  ];

  // Animation definitions for Framer Motion
  const cardVariants = {
    hidden: { opacity: 0, y: 30, boxShadow: "0 4px 6px rgba(0, 0, 0, 0)" },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      boxShadow: "0 4px 6px rgba(0, 0, 0, 0)",
      transition: { delay: i * 0.1, duration: 0.4, ease: "easeOut" }
    }),
    featured: {
      opacity: 1,
      y: 0,
      boxShadow: "0 4px 6px rgba(0, 0, 0, 0)",
      transition: { duration: 0.2 }
    },
    exit: { 
      opacity: 0, 
      y: 20, 
      boxShadow: "0 4px 6px rgba(0, 0, 0, 0)",
      transition: { duration: 0.2, ease: "easeIn" } 
    },
    hover: { 
      y: -8, 
      boxShadow: "0 15px 30px rgba(0, 0, 0, 0.25)",
      transition: { duration: 0.2, ease: "easeOut" }
    }
  };

  return (
    <section id="projects" className="section-wrapper">
      <div className="projects-header">
        <div>
          <h2 className="section-title">Featured Projects</h2>
        </div>
        <button className="btn-outline" onClick={() => setShowAll(!showAll)}>
          {showAll ? 'Show Less Projects' : 'View All Projects'}
        </button>
      </div>
      
      <div className="projects-grid">
        {/* Featured Projects - Always visible, only have hover animation */}
        {featuredProjects.map((project, i) => (
          <motion.div 
            className="project-card" 
            key={project.title}
            variants={cardVariants}
            initial="featured"
            animate="featured"
            whileHover="hover"
          >
            <div className="project-image">
              {project.image}
            </div>
            <div className="project-info">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>
              <div className="project-tags">
                {project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}
              </div>
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ marginTop: '1.5rem', display: 'inline-flex', width: 'max-content', padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
                View Live Website <ExternalLink size={14} style={{ marginLeft: '6px' }} />
              </a>
            </div>
          </motion.div>
        ))}

        {/* Academic Projects - Animate in and out */}
        <AnimatePresence>
          {showAll && academicProjects.map((project, i) => (
            <motion.div 
              className="project-card" 
              key={project.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              whileHover="hover"
            >
              <div className="project-image">
                <div className="project-image-mock" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6366f1', fontSize: '1.5rem', fontWeight: 'bold' }}>
                  {project.mockText}
                </div>
              </div>
              <div className="project-info">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.desc}</p>
                <div className="project-tags">
                  {project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

      </div>
    </section>
  );
}

export default Projects;
