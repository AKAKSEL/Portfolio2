import { Sun, Moon, Code } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

function Header() {
  const [theme, setTheme] = useState('dark');
  const [activeIndex, setActiveIndex] = useState(0);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  const navRefs = useRef([]);
  const isScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef(null);

  const links = [
    { name: 'Home', href: '#home' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' }
  ];

  // Update sliding underline position when activeIndex changes or window resizes
  useEffect(() => {
    const updateIndicator = () => {
      if (navRefs.current[activeIndex]) {
        const el = navRefs.current[activeIndex];
        setIndicatorStyle({
          left: el.offsetLeft,
          width: el.offsetWidth
        });
      }
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeIndex]);

  // Scroll Spy to update active link as page is scrolled
  useEffect(() => {
    const sectionIds = ['home', 'projects', 'skills', 'about', 'contact'];

    const handleScroll = () => {
      if (isScrollingRef.current) return;

      // Detect if user has scrolled to the bottom of the page
      const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50;
      if (isAtBottom) {
        setActiveIndex(sectionIds.length - 1);
        return;
      }

      // Check which section is in the top-middle part of the viewport
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (let i = 0; i < sectionIds.length; i++) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveIndex(i);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  const handleNavClick = (index) => {
    setActiveIndex(index);
    isScrollingRef.current = true;

    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    // Set lock duration to cover smooth scrolling transition
    scrollTimeoutRef.current = setTimeout(() => {
      isScrollingRef.current = false;
    }, 800);
  };

  const toggleTheme = (newTheme) => {
    if (newTheme === 'light') {
      document.body.classList.add('light-mode');
      setTheme('light');
    } else {
      document.body.classList.remove('light-mode');
      setTheme('dark');
    }
  };

  return (
    <nav className="navbar" style={{ display: 'block', padding: '1rem 0' }}>
      <div className="navbar-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1100px', margin: '0 auto', padding: '0 2rem', position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Code size={26} style={{ color: '#3b82f6' }} />
        </div>
        
        <div className="nav-links-container" style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>
          <div className="nav-links">
            {links.map((link, index) => (
              <a 
                key={link.name}
                href={link.href} 
                ref={el => navRefs.current[index] = el}
                className={activeIndex === index ? 'active' : ''}
                onClick={() => handleNavClick(index)}
              >
                {link.name}
              </a>
            ))}
            <div className="nav-indicator" style={{ left: indicatorStyle.left, width: indicatorStyle.width }} />
          </div>
        </div>

        <div className="nav-theme-toggle">
          <button 
            className={`theme-btn ${theme === 'light' ? 'active' : ''}`} 
            onClick={() => toggleTheme('light')}
            aria-label="Light Mode"
          >
            <Sun size={18} />
          </button>
          <button 
            className={`theme-btn ${theme === 'dark' ? 'active' : ''}`}
            onClick={() => toggleTheme('dark')}
            aria-label="Dark Mode"
          >
            <Moon size={18} />
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Header;
