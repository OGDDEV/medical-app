import './App.css';
import { useState, useEffect } from 'react';
import mls1 from './images/mls 1.jpg';
import mls2 from './images/mls 2.jpg';
import mls3 from './images/mls 3.jpg';
import mls4 from './images/mls 4.jpg';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [counters, setCounters] = useState({
    tests: 0,
    patients: 0,
    accuracy: 0,
    years: 0
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const animateCounters = () => {
      const interval = setInterval(() => {
        setCounters(prev => ({
          tests: prev.tests < 50000 ? prev.tests + 1000 : 50000,
          patients: prev.patients < 100000 ? prev.patients + 2000 : 100000,
          accuracy: prev.accuracy < 99.8 ? prev.accuracy + 0.1 : 99.8,
          years: prev.years < 20 ? prev.years + 0.5 : 20
        }));
      }, 10);
      return () => clearInterval(interval);
    };
    animateCounters();
  }, []);

  return (
    <div className="App">
      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="nav-logo">
            <span className="logo-icon">⚕️</span>
            <span>MedLab</span>
          </div>
          <div className="nav-menu">
            <a href="#services">Services</a>
            <a href="#aspects">Lab Aspects</a>
            <a href="#stats">Our Impact</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Advanced Medical Laboratory Services</h1>
          <p className="hero-subtitle">Precision. Accuracy. Care.</p>
          <button className="cta-button">Get Started</button>
        </div>
        <div className="hero-images">
          <img src={mls1} alt="Medical Lab 1" className="hero-img img1" />
          <img src={mls2} alt="Medical Lab 2" className="hero-img img2" />
        </div>
      </section>

      {/* What is Medical Lab Section */}
      <section className="what-is-lab">
        <div className="what-is-content">
          <h2>What is a Medical Laboratory?</h2>
          <p className="intro-text">
            A medical laboratory is a facility where samples from patients are analyzed to provide essential diagnostic information. It's the backbone of modern healthcare, helping doctors understand what's happening inside the human body.
          </p>
          <div className="what-is-grid">
            <div className="what-is-card">
              <h3>🔍 How It Works</h3>
              <p>Patients provide samples (blood, urine, saliva). Our trained scientists analyze these using advanced equipment to detect diseases, infections, and health conditions.</p>
            </div>
            <div className="what-is-card">
              <h3>⚡ Why It's Important</h3>
              <p>Laboratory tests provide 70% of diagnostic information used by physicians. Without labs, doctors would be working blind, unable to accurately diagnose or treat patients.</p>
            </div>
            <div className="what-is-card">
              <h3>🎯 The Goal</h3>
              <p>To deliver accurate, reliable, and fast test results that help save lives, prevent diseases, and guide effective treatment decisions.</p>
            </div>
          </div>
        </div>
        <img src={mls1} alt="Medical Lab" className="what-is-image" />
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <h2>Our Laboratory Services</h2>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">🧬</div>
            <h3>Genetics & DNA Analysis</h3>
            <p>Advanced genetic testing for hereditary conditions and personalized medicine.</p>
            <small>Detect genetic disorders early and plan treatment accordingly.</small>
          </div>
          <div className="service-card">
            <div className="service-icon">🩸</div>
            <h3>Hematology Testing</h3>
            <p>Complete blood analysis for diagnosis and monitoring of blood disorders.</p>
            <small>Detect anemia, infections, leukemia, and other blood conditions.</small>
          </div>
          <div className="service-card">
            <div className="service-icon">🔬</div>
            <h3>Clinical Chemistry</h3>
            <p>Comprehensive biochemical and metabolic testing for disease diagnosis.</p>
            <small>Measure glucose, kidney function, liver function, and cholesterol levels.</small>
          </div>
          <div className="service-card">
            <div className="service-icon">🦠</div>
            <h3>Microbiology Testing</h3>
            <p>Bacterial and viral identification for accurate treatment planning.</p>
            <small>Identify infection-causing organisms for targeted antibiotic therapy.</small>
          </div>
        </div>
      </section>

      {/* Medical Aspects Section */}
      <section id="aspects" className="aspects">
        <h2>Key Medical Laboratory Aspects</h2>
        <div className="aspects-container">
          <div className="aspect-item">
            <img src={mls3} alt="Lab Aspects 1" />
            <div className="aspect-content">
              <h3>Quality Assurance</h3>
              <p>Every test undergoes rigorous quality control protocols to ensure reliability and precision. Our commitment to excellence means results you can trust.</p>
              <ul>
                <li>ISO 15189 Certified</li>
                <li>Regular Proficiency Testing</li>
                <li>Continuous Improvement</li>
              </ul>
            </div>
          </div>

          <div className="aspect-item reverse">
            <img src={mls4} alt="Lab Aspects 2" />
            <div className="aspect-content">
              <h3>Patient Care & Safety</h3>
              <p>We prioritize patient safety and comfort throughout the testing process. Our trained phlebotomists and scientists ensure a seamless experience.</p>
              <ul>
                <li>Sterile Procedures</li>
                <li>Rapid Turnaround Time</li>
                <li>Confidentiality Guaranteed</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section id="stats" className="statistics">
        <h2>Growing Impact in Medical Science</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{counters.tests.toLocaleString()}</div>
            <p>Tests Completed</p>
            <span className="growth-badge">↑ 35% YoY</span>
          </div>
          <div className="stat-card">
            <div className="stat-number">{counters.patients.toLocaleString()}</div>
            <p>Patients Served</p>
            <span className="growth-badge">↑ 42% YoY</span>
          </div>
          <div className="stat-card">
            <div className="stat-number">{counters.accuracy.toFixed(1)}%</div>
            <p>Diagnostic Accuracy</p>
            <span className="growth-badge">Industry Leading</span>
          </div>
          <div className="stat-card">
            <div className="stat-number">{Math.floor(counters.years)}+</div>
            <p>Years of Excellence</p>
            <span className="growth-badge">Since 2004</span>
          </div>
        </div>
      </section>

      {/* Life Sector Impact Section */}
      <section className="impact-sector">
        <h2>How Medical Labs Impact Every Life Sector</h2>
        <div className="impact-container">
          <div className="impact-item">
            <img src={mls2} alt="Healthcare Impact" />
            <div className="impact-info">
              <h3>🏥 Healthcare Sector</h3>
              <p>Labs are the foundation of clinical decision-making. They enable early disease detection, accurate diagnosis, and treatment monitoring for millions of patients worldwide.</p>
              <ul>
                <li><strong>Early Detection:</strong> Catch diseases before symptoms appear</li>
                <li><strong>Accurate Diagnosis:</strong> Distinguish between similar conditions</li>
                <li><strong>Treatment Monitoring:</strong> Track patient progress during therapy</li>
              </ul>
            </div>
          </div>

          <div className="impact-item reverse">
            <img src={mls3} alt="Research Impact" />
            <div className="impact-info">
              <h3>🔬 Research & Development</h3>
              <p>Medical laboratories drive pharmaceutical innovation and medical breakthroughs by testing new drugs, vaccines, and treatments before they reach patients.</p>
              <ul>
                <li><strong>Drug Development:</strong> Test efficacy and safety of new medications</li>
                <li><strong>Vaccine Creation:</strong> Develop immunity against infectious diseases</li>
                <li><strong>Clinical Trials:</strong> Validate new treatment approaches</li>
              </ul>
            </div>
          </div>

          <div className="impact-item">
            <img src={mls4} alt="Public Health Impact" />
            <div className="impact-info">
              <h3>🌍 Public Health & Epidemiology</h3>
              <p>Labs detect disease outbreaks, track disease patterns, and provide crucial data for public health initiatives and disease prevention strategies.</p>
              <ul>
                <li><strong>Disease Surveillance:</strong> Monitor disease trends in populations</li>
                <li><strong>Outbreak Detection:</strong> Identify new infections early</li>
                <li><strong>Prevention Planning:</strong> Guide public health interventions</li>
              </ul>
            </div>
          </div>

          <div className="impact-item reverse">
            <img src={mls1} alt="Education Impact" />
            <div className="impact-info">
              <h3>📚 Education & Workforce Development</h3>
              <p>Medical labs provide training grounds for future healthcare professionals, contributing to a skilled workforce and advancing medical science knowledge.</p>
              <ul>
                <li><strong>Professional Training:</strong> Educate laboratory technicians and scientists</li>
                <li><strong>Research Opportunities:</strong> Enable students to conduct real research</li>
                <li><strong>Knowledge Advancement:</strong> Contribute to scientific literature</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Message */}
      <section className="education">
        <div className="education-content">
          <h2>Why Medical Laboratory Science Matters</h2>
          <div className="education-message">
            <p>
              Medical Laboratory Scientists are the unsung heroes of healthcare. We perform vital diagnostic tests that guide physicians in making critical treatment decisions. Our work affects every patient—from detecting infections to identifying chronic diseases and monitoring treatment effectiveness.
            </p>
            <p>
              In today's healthcare landscape, accurate laboratory testing is more important than ever. With advancing technologies and growing disease complexity, the role of medical laboratories continues to expand, ensuring better patient outcomes through precision medicine.
            </p>
            <div className="importance-highlight">
              <h3>Key Statistics on Lab Impact:</h3>
              <ul>
                <li>🎯 <strong>70%</strong> of clinical decisions are based on lab test results</li>
                <li>🔍 Labs detect <strong>99% of infections</strong> before symptoms appear</li>
                <li>💊 <strong>80%</strong> of hospital admissions are supported by lab data</li>
                <li>📈 Lab testing helps <strong>prevent 30%</strong> of premature deaths</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Beginner's Guide Section */}
      <section className="beginners-guide">
        <h2>Medical Lab Testing - A Beginner's Guide</h2>
        <div className="guide-grid">
          <div className="guide-step">
            <div className="step-number">1</div>
            <h3>Sample Collection</h3>
            <p>Your healthcare provider requests a test. You provide a sample—usually blood, but could be urine, saliva, or tissue.</p>
          </div>
          <div className="guide-step">
            <div className="step-number">2</div>
            <h3>Processing</h3>
            <p>Samples are labeled, logged, and prepared for analysis using standardized protocols to prevent contamination.</p>
          </div>
          <div className="guide-step">
            <div className="step-number">3</div>
            <h3>Analysis</h3>
            <p>Scientists use advanced analyzers and microscopes to examine samples, measuring hundreds of parameters.</p>
          </div>
          <div className="guide-step">
            <div className="step-number">4</div>
            <h3>Quality Check</h3>
            <p>Results are verified against quality standards and cross-checked to ensure accuracy before reporting.</p>
          </div>
          <div className="guide-step">
            <div className="step-number">5</div>
            <h3>Reporting</h3>
            <p>Results are securely sent to your doctor, complete with reference ranges and clinical interpretation.</p>
          </div>
          <div className="guide-step">
            <div className="step-number">6</div>
            <h3>Clinical Action</h3>
            <p>Your doctor uses the results to diagnose conditions, adjust treatments, or recommend further testing.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="footer">
        <div className="footer-content">
          <h3>Get in Touch</h3>
          <p>📞 09164988325</p>
          <p>📧 ogdabdul@gmail.com</p>
          <p className="copyright">&copy; 2026 MedLab. All rights reserved. Your health, our priority.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
