import React, { useState, useEffect } from 'react';
import { 
  Download, 
  Mail, 
  Phone, 
  Github, 
  Linkedin, 
  Code, 
  Database, 
  Globe, 
  Award,
  BookOpen,
  Briefcase,
  User,
  Menu,
  X,
  ExternalLink
} from 'lucide-react';

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Handle scroll to update active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'education', 'experience', 'projects', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const handleDownloadResume = async () => {
    try {
      // First, try to fetch the PDF to check if it exists
      const response = await fetch('/assets/Saniha_resume.pdf');
      
      if (!response.ok) {
        // If PDF doesn't exist, show an alert
        alert('Resume PDF not found. Please make sure Saniha_resume.pdf is placed in the public/assets/ folder.');
        return;
      }

      // Create download link
      const link = document.createElement('a');
      link.href = '/assets/Saniha_resume.pdf';
      link.download = 'Saniha_Shetty_Resume.pdf';
      link.target = '_blank'; // Open in new tab as fallback
      
      // Trigger download
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error downloading resume:', error);
      // Fallback: try to open in new tab
      window.open('/assets/Saniha_resume.pdf', '_blank');
    }
  };

  const NavItem = ({ href, children, isActive }) => (
    <button
      onClick={() => scrollToSection(href)}
      className={`px-4 py-2 rounded-lg transition-all duration-300 ${
        isActive
          ? 'bg-white/20 text-white shadow-lg'
          : 'text-white/80 hover:text-white hover:bg-white/10'
      }`}
    >
      {children}
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-300 to-indigo-400">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/10 backdrop-blur-lg border-b border-white/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <span className="text-white font-semibold text-lg">Saniha Shetty</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-2">
              <NavItem href="home" isActive={activeSection === 'home'}>Home</NavItem>
              <NavItem href="about" isActive={activeSection === 'about'}>About</NavItem>
              <NavItem href="education" isActive={activeSection === 'education'}>Education</NavItem>
              <NavItem href="experience" isActive={activeSection === 'experience'}>Experience</NavItem>
              <NavItem href="projects" isActive={activeSection === 'projects'}>Projects</NavItem>
              <NavItem href="skills" isActive={activeSection === 'skills'}>Skills</NavItem>
              <NavItem href="contact" isActive={activeSection === 'contact'}>Contact</NavItem>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden bg-white/10 backdrop-blur-lg rounded-lg m-4 p-4 space-y-2">
              <NavItem href="home" isActive={activeSection === 'home'}>Home</NavItem>
              <NavItem href="about" isActive={activeSection === 'about'}>About</NavItem>
              <NavItem href="education" isActive={activeSection === 'education'}>Education</NavItem>
              <NavItem href="experience" isActive={activeSection === 'experience'}>Experience</NavItem>
              <NavItem href="projects" isActive={activeSection === 'projects'}>Projects</NavItem>
              <NavItem href="skills" isActive={activeSection === 'skills'}>Skills</NavItem>
              <NavItem href="contact" isActive={activeSection === 'contact'}>Contact</NavItem>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-16">
        <div className="text-center text-white px-4">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center shadow-2xl mb-6">
              <span className="text-white font-bold text-5xl">S</span>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
            SANIHA SHETTY
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-white/90">
            Java Developer & Full Stack Enthusiast
          </p>
          
          <p className="text-lg mb-12 max-w-2xl mx-auto text-white/80 leading-relaxed">
            Passionate programming enthusiast driven to solve complex problems and continuously learn and grow. 
            My goal is to contribute meaningfully to innovative projects and make an impact in the world of technology.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={handleDownloadResume}
              className="flex items-center space-x-2 bg-white text-purple-600 px-6 py-3 rounded-full font-semibold hover:bg-purple-50 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <Download size={20} />
              <span>Download Resume</span>
            </button>
            
            <button
              onClick={() => scrollToSection('contact')}
              className="flex items-center space-x-2 border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-purple-600 transition-all duration-300"
            >
              <Mail size={20} />
              <span>Get in Touch</span>
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-16">About Me</h2>
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-xl">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-48 h-48 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center shadow-2xl">
                <User size={80} className="text-white" />
              </div>
              <div className="flex-1 text-white">
                <h3 className="text-2xl font-semibold mb-4">Hello, I'm Saniha!</h3>
                <p className="text-lg leading-relaxed mb-6">
                  I am a passionate programming enthusiast currently pursuing my Master's in Computer Application 
                  with a CGPA of 9.40. I specialize in Java development and full-stack web applications using 
                  modern technologies like React and Spring Boot.
                </p>
                <p className="text-lg leading-relaxed">
                  My journey in technology is driven by curiosity and the desire to solve complex problems. 
                  I continuously strive to learn new technologies and contribute meaningfully to innovative projects 
                  that can make a real impact in the world of technology.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-16">Education</h2>
          <div className="space-y-8">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-xl">
              <div className="flex items-start space-x-4">
                <div className="bg-purple-600 p-3 rounded-lg">
                  <BookOpen className="text-white" size={24} />
                </div>
                <div className="flex-1 text-white">
                  <h3 className="text-2xl font-semibold mb-2">Master Of Computer Application</h3>
                  <p className="text-purple-200 font-medium mb-2">Shree Devi Institute Of Technology Kenjar</p>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                    <span className="text-white/80">CGPA: 9.40</span>
                    <span className="text-white/80">Dec 2023 - Sep 2025</span>
                  </div>
                  <p className="text-white/90">
                    Learned and applied Spring Boot and React to build scalable and user-friendly web applications. 
                    Developed full-stack applications with features such as form validation, event handling, 
                    and dynamic UI components to enhance user experience.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-xl">
              <div className="flex items-start space-x-4">
                <div className="bg-pink-600 p-3 rounded-lg">
                  <BookOpen className="text-white" size={24} />
                </div>
                <div className="flex-1 text-white">
                  <h3 className="text-2xl font-semibold mb-2">Bachelor Of Computer Application</h3>
                  <p className="text-pink-200 font-medium mb-2">SDM College Of Business Management</p>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                    <span className="text-white/80">CGPA: 8.01</span>
                    <span className="text-white/80">Aug 2020 - Sep 2023</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-16">Experience</h2>
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-xl">
            <div className="flex items-start space-x-4">
              <div className="bg-indigo-600 p-3 rounded-lg">
                <Briefcase className="text-white" size={24} />
              </div>
              <div className="flex-1 text-white">
                <h3 className="text-2xl font-semibold mb-2">Java Developer Intern</h3>
                <p className="text-indigo-200 font-medium mb-2">CODTECH IT SOLUTIONS</p>
                <p className="text-white/80 mb-4">Dec 2024 - Jan 2025</p>
                <p className="text-white/90">
                  Worked as a Java Developer Intern, gaining hands-on experience in Java development, 
                  contributing to real-world projects and enhancing my technical skills in a professional environment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-16">Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-purple-600 p-3 rounded-lg">
                  <Code className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-semibold text-white">AI-Powered Resume Matcher</h3>
              </div>
              <p className="text-white/90 mb-6 leading-relaxed">
                Developed an AI-powered resume analysis system with a React frontend and serverless backend (AWS Lambda) 
                for real-time resume–job description matching. The system integrates OpenAI NLP models to extract skills, 
                experience, and keywords, generating a compatibility score through semantic similarity and keyword weighting.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-purple-600/50 text-white px-3 py-1 rounded-full text-sm">React</span>
                <span className="bg-purple-600/50 text-white px-3 py-1 rounded-full text-sm">AWS Lambda</span>
                <span className="bg-purple-600/50 text-white px-3 py-1 rounded-full text-sm">OpenAI</span>
                <span className="bg-purple-600/50 text-white px-3 py-1 rounded-full text-sm">NLP</span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-pink-600 p-3 rounded-lg">
                  <Award className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-semibold text-white">Sortify</h3>
              </div>
              <p className="text-white/90 mb-6 leading-relaxed">
                Developed a web application using Spring Boot (backend) and React (frontend) to visualize and compare 
                sorting algorithms through an interactive UI. The application analyzes time and space complexities 
                to help users evaluate algorithm performance effectively.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-pink-600/50 text-white px-3 py-1 rounded-full text-sm">Spring Boot</span>
                <span className="bg-pink-600/50 text-white px-3 py-1 rounded-full text-sm">React</span>
                <span className="bg-pink-600/50 text-white px-3 py-1 rounded-full text-sm">Algorithm Visualization</span>
                <span className="bg-pink-600/50 text-white px-3 py-1 rounded-full text-sm">Data Structures</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-16">Skills</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-xl">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-purple-600 p-3 rounded-lg">
                  <Code className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-white">Programming</h3>
              </div>
              <div className="space-y-2">
                <span className="inline-block bg-purple-600/50 text-white px-3 py-1 rounded-full text-sm mr-2 mb-2">Java</span>
                <span className="inline-block bg-purple-600/50 text-white px-3 py-1 rounded-full text-sm mr-2 mb-2">Python</span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-xl">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-pink-600 p-3 rounded-lg">
                  <Globe className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-white">Web / Backend</h3>
              </div>
              <div className="space-y-2">
                <span className="inline-block bg-pink-600/50 text-white px-3 py-1 rounded-full text-sm mr-2 mb-2">HTML</span>
                <span className="inline-block bg-pink-600/50 text-white px-3 py-1 rounded-full text-sm mr-2 mb-2">CSS</span>
                <span className="inline-block bg-pink-600/50 text-white px-3 py-1 rounded-full text-sm mr-2 mb-2">React</span>
                <span className="inline-block bg-pink-600/50 text-white px-3 py-1 rounded-full text-sm mr-2 mb-2">Spring Boot</span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-xl">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-indigo-600 p-3 rounded-lg">
                  <Database className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-white">Databases</h3>
              </div>
              <div className="space-y-2">
                <span className="inline-block bg-indigo-600/50 text-white px-3 py-1 rounded-full text-sm mr-2 mb-2">MySQL</span>
                <span className="inline-block bg-indigo-600/50 text-white px-3 py-1 rounded-full text-sm mr-2 mb-2">MySQL Workbench</span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-xl">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-purple-600 p-3 rounded-lg">
                  <Github className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-white">Tools</h3>
              </div>
              <div className="space-y-2">
                <span className="inline-block bg-purple-600/50 text-white px-3 py-1 rounded-full text-sm mr-2 mb-2">Git</span>
                <span className="inline-block bg-purple-600/50 text-white px-3 py-1 rounded-full text-sm mr-2 mb-2">GitHub</span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-xl">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-pink-600 p-3 rounded-lg">
                  <BookOpen className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-white">Concepts</h3>
              </div>
              <div className="space-y-2">
                <span className="inline-block bg-pink-600/50 text-white px-3 py-1 rounded-full text-sm mr-2 mb-2">OOP</span>
                <span className="inline-block bg-pink-600/50 text-white px-3 py-1 rounded-full text-sm mr-2 mb-2">DBMS</span>
                <span className="inline-block bg-pink-600/50 text-white px-3 py-1 rounded-full text-sm mr-2 mb-2">DSA</span>
                <span className="inline-block bg-pink-600/50 text-white px-3 py-1 rounded-full text-sm mr-2 mb-2">OS</span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-xl">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-indigo-600 p-3 rounded-lg">
                  <Globe className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-white">Networking</h3>
              </div>
              <div className="space-y-2">
                <span className="inline-block bg-indigo-600/50 text-white px-3 py-1 rounded-full text-sm mr-2 mb-2">Network Troubleshooting</span>
                <span className="inline-block bg-indigo-600/50 text-white px-3 py-1 rounded-full text-sm mr-2 mb-2">LAN/WAN Configuration</span>
                <span className="inline-block bg-indigo-600/50 text-white px-3 py-1 rounded-full text-sm mr-2 mb-2">Firewall</span>
              </div>
            </div>
          </div>

          <div className="mt-12 bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-xl">
            <h3 className="text-2xl font-semibold text-white mb-4 text-center">Soft Skills</h3>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-medium">Communication</span>
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-medium">Technical Documentation</span>
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-medium">Problem Solving</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-16">Get In Touch</h2>
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-xl">
            <div className="text-center mb-8">
              <p className="text-xl text-white/90 mb-8">
                I'm always interested in new opportunities and exciting projects. 
                Let's connect and discuss how we can work together!
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-purple-600 p-3 rounded-lg">
                    <Mail className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Email</h3>
                    <a href="mailto:sanihashetty2002@gmail.com" className="text-purple-200 hover:text-white transition-colors">
                      sanihashetty2002@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="bg-pink-600 p-3 rounded-lg">
                    <Phone className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Phone</h3>
                    <a href="tel:+917899835133" className="text-pink-200 hover:text-white transition-colors">
                      +91 7899835133
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="bg-indigo-600 p-3 rounded-lg">
                    <User className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Location</h3>
                    <p className="text-indigo-200">Urwa Mangalore</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-purple-600 p-3 rounded-lg">
                    <Linkedin className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">LinkedIn</h3>
                    <a 
                      href="https://www.linkedin.com/in/saniha-shetty03" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-purple-200 hover:text-white transition-colors flex items-center space-x-1"
                    >
                      <span>linkedin.com/in/saniha-shetty03</span>
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="bg-pink-600 p-3 rounded-lg">
                    <Github className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">GitHub</h3>
                    <a 
                      href="https://github.com/Saniha003" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-pink-200 hover:text-white transition-colors flex items-center space-x-1"
                    >
                      <span>github.com/Saniha003</span>
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-center mt-12">
              <button
                onClick={handleDownloadResume}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 flex items-center space-x-2 mx-auto"
              >
                <Download size={20} />
                <span>Download Resume</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/20 backdrop-blur-lg py-8 px-4 border-t border-white/20">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">S</span>
            </div>
            <span className="text-white font-semibold">Saniha Shetty</span>
          </div>
          <p className="text-white/70">
            © 2025 Saniha Shetty. Built with React & Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;