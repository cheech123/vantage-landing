import './App.css';
import heroVideo from './assets/video/vantage-hero.mp4';

function App(){
  return(
    <div className="App">
      <nav className="navbar">
        <div className="logo">VANTAGE</div>
        <a href="#footer"><button className="cta-min">Work With Us</button></a>
      </nav>

      <header className="hero" >
        {/* The Video Background */}
        <video autoPlay muted loop playsInline className="hero-video">
          <source src={heroVideo} type="video/mp4" />
        </video>

        {/* Overlay to darken the video so text pops */}
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="eyebrow">Digital Strategy & Engineering</span>
          <h1>Architecture for the <br/>
          <span className="italic">Modern Enterprise.</span></h1>
          <p>We build high-performance digital products that bridge the gap between complex code and elegant design.</p>
          <div className="btn-group">
            <a href="#projects"><button className="btn-primary">View Projects</button></a>
            <a href="#process">
              <button className="btn-secondary">The Process</button></a>
          </div>
        </div>
      </header>

      <section className="social-proof">
        <p className="proof-label">Trusted by industry leaders & growing ventures</p>
        <div className="logo-grid">
          <div className="client-logo">ADORA CAPITAL</div> 
          <div className="client-logo">ELARA HQ</div>      
          <div className="client-logo">NEXUS LABS</div>    
          <div className="client-logo">AURACAST</div> 
        </div>

        <div className="metric-grid">
          <div className="metric-card highlight">
            <span className="metric-value">40%</span>
            <span className="metric-label">Faster Load Velocity</span>
          </div>

          <div className="metric-card">
            <span className="metric-value">10k+</span>
            <span className="metric-label">Automated Workflows</span>
          </div>

          <div className="metric-card">
            <span className="metric-value">99.9%</span>
            <span className="metric-label">System Architecture Uptime</span>
          </div>

          <div className="metric-card">
            <span className="metric-value">0ms</span>
            <span className="metric-label">Downtime / AuraCast Migration</span>
          </div>
        </div>

        <div className="testimonial-card">
          <p>"The transition was seamless. Having our digital infrastructure handled with such precision allowed us to focus entirely on our launch."</p>
          <cite>— Carmen, Adora Capital</cite>
        </div>
      </section>

      <section id="services" className="services">
        <div className="services-header">
          <span className="eyebrow">Services</span>
        </div>

        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">01</div>
            <h3>Digital Engineering</h3>
            <p>Building scalable web applications using React and Node.js with a focus on high-performance architecture.</p>
            <ul className="service-list">
              <li>Custom Web Apps</li>
              <li>API Integration</li>
              <li>Database Design</li>
            </ul>
          </div>

          <div className="service-card">
            <div className="service-icon">02</div>
            <h3>Cloud Infrastructure</h3>
            <p>Seamless deployment and domain management. We ensure your digital home is secure and always online.</p>
            <ul className="service-list">
              <li>Zero-Downtime Migration</li>
              <li>Vercel & AWS Setup</li>
              <li>Security Audits</li>
            </ul>
          </div>

          <div className="service-card">
            <div className="service-icon">03</div>
            <h3>Growth Strategy</h3>
            <p>Transforming technical requirements into business results through strategic UI/UX and performance optimization.</p>
            <ul className="service-list">
              <li>SEO Engineering</li>
              <li>Conversion Strategy</li>
              <li>Performance Tuning</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="process" className="process">
        <div className="process-header">
          <span className="eyebrow">Our Method</span>
          <h2>How we build at Vantage.</h2>
        </div>

        <div className="process-stack">
          <div className="process-card step-1">
            <span className="step-num">01</span>
            <h3>Discovery</h3>
            <p>We deep-dive into your business logic and technical requirements to define the roadmap.</p>
          </div>

          <div className="process-card step-2">
            <span className="step-num">02</span>
            <h3>Architecture</h3>
            <p>Engineering the "engine"—from React component structures to secure cloud hosting.</p>
          </div>

          <div className="process-card step-3">
            <span className="step-num">03</span>
            <h3>Deployment</h3>
            <p>A seamless launch with 100% uptime and ongoing performance monitoring.</p>
          </div>
        </div>
      </section>

      <section id="projects" className="projects">
        <div className="projects-header">
          <span className="eyebrow">Selected Works</span>
          <h2>Case Studies in Digital Excellence</h2>
        </div>
        
        <div className="project-item">
          <div className="project-info">
            <span className="project-category">Full-Stack Development & Hosting</span>
            <h3>AuraCast</h3>
            <p>A complete digital overhaul. We managed the strategic migration of legacy domains and implemented a high-performance landing page architecture with zero downtime.</p>
            <ul className="project-tags">
              <li>React</li>
              <li>Node.js</li>
              <li>DNS Architecture</li>
            </ul>
          </div>
          <div className="project-mockup">
            <div className="macbook-mockup">
              <img src={require('./assets/images/project-1.png')} alt="AuraCast Project" />
            </div>
          </div>
        </div>

        <div className="project-item reverse">
          <div className="project-info">
            <span className="project-category">Mobile-First Engineering</span>
            <h3>Carta Zara</h3>
            <p>A proprietary system dashboard designed for a PR agency that specialises in Competitive Style Analysis.</p>
            <ul className="project-tags">
              <li>Mobile App</li>
              <li>UI/UX</li>
              <li>AWS</li>
            </ul>
          </div>  
          <div className="project-mockup">
            <div className="iphone-mockup">
              <img src={require('./assets/images/phone-mockup.jpg')} alt="Carta Zara" />
            </div>
          </div>
        </div>
      </section>

      <footer id="footer" className="footer">
        <div className="footer-cta">
          <h2 className="italic">Ready to build the next vantage point?</h2>
          <p>Currently accepting select partnerships for 2026.</p>
          <a href="mailto:your-email@example.com" className="btn-primary">Start the Conversation</a>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-brand">
            <span className="logo">VANTAGE</span>
            <p>© 2026 Strategic Digital Architecture.</p>
          </div>
          
          <div className="footer-links">
            <div className="link-group">
              <h4>Capabilities</h4>
              <a href="#services">Engineering</a>
              <a href="#services">Infrastructure</a>
            </div>
            <div className="link-group">
              <h4>Social</h4>
              <a href="https://linkedin.com">LinkedIn</a>
              <a href="https://github.com">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

