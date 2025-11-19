import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import ZooTourManager from '../src/Zoo';
import ColorGuessGame from '../src/colorguess';


interface Project {
  id: string;
  title: string;
  description: string;
  embedUrl?: string;
  demoUrl?: string;
  githubUrl?: string;
  thumbnail?: string;
}

type Page = 'home' | 'projects' | 'contact' | 'zoo' | 'guess';

const Portfolio = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const projects: Project[] = [
    {
      id: '1',
      title: 'Localify Home Page',
      description: 'The landing page for Localify.org, designed and implemented by me.',
      demoUrl: 'https://localify.org/',
      embedUrl: "//embed.figma.com/proto/Z2DdnjuzhZNq0QIeSX9QhW/home-page-rework?scaling=scale-down&content-scaling=fixed&page-id=0%3A1&node-id=23-182&embed-host=share",
      thumbnail: "Localifylanding.png",
    },
    {
      id: '2',
      title: 'Localify Mobile App',
      description: 'An iOS app consistent with branding to bring local music recommendation to mobile devices.',
      demoUrl: 'https://apps.apple.com/us/app/localify-org/id6740751616',
      embedUrl: "https://embed.figma.com/design/nI7mjM8dIBCJxuF6efSTd8/Localify-Moblie-App?node-id=0-1&embed-host=share",
      thumbnail: "Localify.png",
    },
    {
      id: '3',
      title: 'Automated Zoo Tour Interface',
      description: 'Interactive data visualization dashboard with real-time monitoring and updates',
      demoUrl: '/zoo',
      githubUrl: 'https://github.com/augustdon23/zoo.git',
      thumbnail: "zoo.png",
    },
    {
      id: '4',
      title: 'Number Guess Game',
      description: 'Interactive number guessing game with color-coded feedback system built with React and TypeScript.',
      demoUrl: '/colorguess',
      githubUrl: 'https://github.com/augustdon23/number-game.git',
      thumbnail: 'colorguess.png',
    },
    {
      id: '5',
      title: 'BookWorm App',
      description: 'Mobile reading companion app with book tracking and community features.',
      embedUrl: "//embed.figma.com/proto/TCL91BDImfJ8y6WOz1NaHp/BookWorm?node-id=1-23&p=f&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&embed-host=share",
      thumbnail: "bookworm.png",
    },
    {
      id: '6',
      title: 'Localify Festival Integration',
      description: 'Festival event integration to expand the Localify platform experience.',
      demoUrl: 'https://localify.org/festival/b1e0c4b9-2040-43b4-a2a2-623c9f754ebf/porchfest-ithaca-2025',
      embedUrl: "https://embed.figma.com/design/QwavVEnitiHzLq364Ycuqv/Festival-Integration?embed-host=share",
      thumbnail: "Localify.png",
    }
  ];

  const navigateToPage = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigatetoAbout = () => {
    navigateToPage('home');
    setTimeout(() => {
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  }

  const handleInternalNavigation = (url: string) => {
    if (url === '/zoo') {
      navigateToPage('zoo');
    }
    if (url === '/colorguess') {
      navigateToPage('guess');
    }
  };

  const openModal = useCallback((projectId: string) => {
    setActiveModal(projectId);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(null);
    document.body.style.overflow = '';
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeModal) {
        closeModal();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, closeModal]);

  const activeProject = projects.find(p => p.id === activeModal);

  const isExternalUrl = (url: string) => {
    return url.startsWith('http://') || url.startsWith('https://');
  };

  
  const HomePage = () => (
    <div className="page home-page">
      <div className="hero-content">
        <h1>
          Hi, I'm <span className="gradient-text">August</span>
        </h1>
        <p className="subtitle">UI/UX Designer, Frontend Developer, and Animator</p>
        <p className="description">
          I create intuitive designs and implementations with branding and user needs in mind.
        </p>
        <div className="hero-buttons">
          <button onClick={() => navigateToPage('projects')} className="btn-primary">
            View My Work
          </button>
          <button onClick={() => navigatetoAbout()} className="btn-secondary">
            About Me
          </button>
        </div>
        <div className="scuba-container">
          <img src='scuba.PNG' className='scuba-man' alt="Scuba diver"/>
          <img src='primarybubble.PNG' className='bubble bubble-1' alt=""/>
          <img src='secondarybubble.PNG' className='bubble bubble-2' alt=""/>
          <img src='lightbubble.PNG' className='bubble bubble-3' alt=""/>
          <img src='lightbubble.PNG' className='bubble bubble-4' alt=""/>
          <img src='lightbubble.PNG' className='bubble bubble-5' alt=""/>
        </div>
      </div>
      <div className="about-me-subtitle" id='about' >
          About Me
      </div>
      <div className="about-me" >
        <img src="mephoto.jpeg" className="me-photo"/>
        <p className="decription">
          I am currently a senior at Ithaca College studying Emerging Media with minors in computer science and animation. Emerging Media creates an interdisciplinary foundation that blends design, development, and communication.
          Most recently, I have been working as a UI/UX Designer and Front-End Developer at Localify.org and as a UI/UX Designer with graduate students at Cornell University. At Localify, I design and prototype responsive interfaces using Figma and develop front-end components in React with TypeScript and SCSS. My work focuses on improving accessibility and engagement
          for local artists. We just recently launched our iOS app, which included a substantial amount of user testing and research. At Cornell, I collaborate with researchers to design interactive interfaces for recommendation systems to allow users to speak to the systems in plain language. 
          In addition to my professional experience, I serve as a Teaching Assistant at Ithaca College, mentoring college students in HTML, CSS, and JavaScript while fostering creativity in local high school students through hands-on projects involving robotics and AI tools. 
        </p>
      </div>
    </div>
  );


  const ProjectsPage = () => (
    <div className="page projects-page">
      <div className="page-header">
        <h2>My Projects</h2>
        <p>A collection of design and development work</p>
      </div>
  
      <div className="projects-grid">
        {projects.map(project => (
          <article key={project.id} className="project-card">
            <div className="project-thumbnail">
              {project.thumbnail ? (
                <img src={project.thumbnail} alt={project.title} />
              ) : (
                <div className="thumbnail-placeholder">
                  {project.title.charAt(0)}
                </div>
              )}
              <div className="project-overlay">
                <button className="btn-view" onClick={() => openModal(project.id)}>
                  View Project
                </button>
              </div>
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );

  const ZooPage = () => (
    <div className="page zoo-page">
      <div className="back-button-container">
        <button onClick={() => navigateToPage('projects')} className="btn-back">
          ← Back to Projects
        </button>
      </div>
      <ZooTourManager />
    </div>
  );

  const GuessPage = () => (
    <div className="page guess-page">
      <div className="back-button-container">
        <button onClick={() => navigateToPage('projects')} className="btn-back">
          ← Back to Projects
        </button>
      </div>
      <ColorGuessGame />
    </div>
  );

  const ContactPage = () => (
    <div className="page contact-page">
      <div className="contact-page-header">
        <h2 className='gradient-text'>Get In Touch</h2>
        <p>Let's work together on your next project!</p>
      </div>
      <div className="contact-info">
        <div className='email'>
          <p><b>Email</b></p>
          <p><a href='mailto:augustdonatoo@gmail.com'>augustdonatoo@gmail.com</a></p>
        </div>
        <p><b>LinkedIn</b></p>
        <p><a href='https://www.linkedin.com/in/augustdonato/'>augustdonato</a></p>
      </div>
      <img src='primarybubble.PNG' className='bubble1' alt=""/>
      <img src='secondarybubble.PNG' className='bubble2' alt=""/>
      <img src='lightbubble.PNG' className='bubble3' alt=""/>
      <img src='primarybubble.PNG' className='bubble4' alt=""/>
      <img src='secondarybubble.PNG' className='bubble5' alt=""/>
      <img src='lightbubble.PNG' className='bubble6' alt=""/>
    </div>
  );

  return (
    <div className="portfolio-app">
      <header className="header">
        <nav className="nav">
        <button 
          onClick={() => navigateToPage('home')}
          className='logo'
        >
          AD
        </button>
          <ul className="nav-links">
            <li>
              <button 
                onClick={() => navigateToPage('home')}
                className={currentPage === 'home' ? 'active' : ''}
              >
                Home
              </button>
            </li>
            <li>
              <button 
                onClick={() => navigateToPage('projects')}
                className={currentPage === 'projects' ? 'active' : ''}
              >
                Projects
              </button>
            </li>
            <li>
              <button 
                onClick={() => navigateToPage('contact')}
                className={currentPage === 'contact' ? 'active' : ''}
              >
                Contact
              </button>
            </li>
          </ul>
        </nav>
      </header>

      <main className="main-content">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'projects' && <ProjectsPage />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'zoo' && <ZooPage />}
        {currentPage === 'guess' && <GuessPage/>}
      </main>


      <footer className="footer">
        <p>&copy; 2025 August Donato. All rights reserved.</p>
      </footer>

      {activeModal && activeProject && (
        <div 
          className="modal-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="modal">
            <button className="modal-close" onClick={closeModal}>×</button>
            <div className="modal-content">
              <h2>{activeProject.title}</h2>
              <p>{activeProject.description}</p>
              
              <div className="modal-options">
                {activeProject.embedUrl && (
                  <a 
                    href={activeProject.embedUrl.replace('/embed/', '/file/')} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="modal-option-btn"
                  >
                    Figma Design
                  </a>
                )}
                
                {activeProject.demoUrl && (
                  isExternalUrl(activeProject.demoUrl) ? (
                    <a 
                      href={activeProject.demoUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="modal-option-btn"
                    >
                      Live Demo
                    </a>
                  ) : (
                    <button 
                      onClick={() => {
                        closeModal();
                        handleInternalNavigation(activeProject.demoUrl!);
                      }}
                      className="modal-option-btn"
                    >
                      Live Demo
                    </button>
                  )
                )}
                
                {activeProject.githubUrl && (
                  <a 
                    href={activeProject.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="modal-option-btn"
                  >
                    Project GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Portfolio;