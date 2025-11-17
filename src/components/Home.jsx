import './Home.css';
import Navbar from './Navbar';
import { CiLocationOn } from "react-icons/ci";
import { CiCalendar } from "react-icons/ci";
import { useNavigate } from 'react-router-dom';
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";
import { FaComments, FaUsers, FaLightbulb, FaMedal } from "react-icons/fa";
import { FaBullseye, FaCheckCircle } from "react-icons/fa";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useState, useEffect, useRef } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';

// Agenda Section Component with Show More functionality
const AgendaSection = () => {
  const [showAll, setShowAll] = useState(false);

  const agendaItems = [
    { tag: 'Registration', title: 'Open for Registrations', description: 'Hi Tea + Registration', time: '4:00 - 4:30 pm' },
    { tag: 'Opening Note', title: 'Opening Note', description: 'Future of Employability, Bridging Academia & Industry', time: '4:30 - 5:00 pm' },
    { tag: 'Q/A', title: 'Q/A', description: 'Q/A Session', time: '5:00 - 5:10 pm' },
    { tag: 'Panel Discussion', title: 'Panel Discussion', description: 'Aligning Campus Skills with Industry Demands', time: '5:10 - 5:40 pm' },
    { tag: 'Open Discussion', title: 'Open Discussion', description: '', time: '5:40 - 6:00 pm' },
    { tag: 'Organizers KeyNote', title: 'Organizers KeyNote', description: 'Demo of In-Pulse', time: '6:00 - 6:30 pm' },
    { tag: 'About Partners', title: 'About Partners', description: '', time: '6:30 - 6:45 pm' },
    { tag: 'Closing Remarks', title: 'Closing Remarks', description: '', time: '6:45 - 7:00 PM' },
    { tag: 'Networking', title: 'Networking + Snacks', description: 'Meet, Collaborate, Impact', time: '7:00 - 7:30 pm' }
  ];

  const visibleItems = showAll ? agendaItems : agendaItems.slice(0, 3);

  return (
    <section className="agenda-section-horizontal">
      <div className="agenda-container-horizontal">
        <motion.h2 
          className="agenda-title-horizontal"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Agenda
        </motion.h2>

        <div className="agenda-list">
          {visibleItems.map((item, index) => (
            <motion.div
              key={index}
              className="agenda-item-horizontal"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="agenda-item-tag">{item.tag}</div>
              <div className="agenda-item-content">
                <h3 className="agenda-item-title">{item.title}</h3>
                {item.description && <p className="agenda-item-description">{item.description}</p>}
              </div>
              <div className="agenda-item-time">{item.time}</div>
              <div className="agenda-item-subtitle">{item.title}</div>
            </motion.div>
          ))}
        </div>

        <motion.button
          className="agenda-show-more-btn"
          onClick={() => setShowAll(!showAll)}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          {showAll ? 'Show Less' : 'Show More'}
        </motion.button>
      </div>
    </section>
  );
};

const Home = () => {
   const navigate = useNavigate();
   const [institutionsCount, setInstitutionsCount] = useState(0);
   const [corporateCount, setCorporateCount] = useState(0);
   const [speakersCount, setSpeakersCount] = useState(0);
   const [participantsCount, setParticipantsCount] = useState(0);
   const statsRef = useRef(null);
   const statsInView = useInView(statsRef, { once: true, amount: 0.3 });
   const scrollTrackRef = useRef(null);

   // Scroll handlers for Why Miss This section
   const scrollLeft = () => {
     if (scrollTrackRef.current) {
       console.log('Scrolling left');
       scrollTrackRef.current.scrollBy({ left: -350, behavior: 'smooth' });
     }
   };

   const scrollRight = () => {
     if (scrollTrackRef.current) {
       console.log('Scrolling right');
       scrollTrackRef.current.scrollBy({ left: 350, behavior: 'smooth' });
     }
   };

    const handleRegisterClick = () => {
    window.open('https://tally.so/r/mKvVag', '_blank'); // Opens Tally form in new tab
  };

  // Counter animation with framer-motion triggered by view
  useEffect(() => {
    if (statsInView) {
      const timer1 = setInterval(() => {
        setInstitutionsCount((prev) => {
          if (prev >= 50) {
            clearInterval(timer1);
            return 50;
          }
          return prev + 1;
        });
      }, 35);

      const timer2 = setInterval(() => {
        setCorporateCount((prev) => {
          if (prev >= 30) {
            clearInterval(timer2);
            return 30;
          }
          return prev + 1;
        });
      }, 45);

      const timer3 = setInterval(() => {
        setSpeakersCount((prev) => {
          if (prev >= 5) {
            clearInterval(timer3);
            return 5;
          }
          return prev + 1;
        });
      }, 150);

      const timer4 = setInterval(() => {
        setParticipantsCount((prev) => {
          if (prev >= 80) {
            clearInterval(timer4);
            return 80;
          }
          return prev + 1;
        });
      }, 25);

      return () => {
        clearInterval(timer1);
        clearInterval(timer2);
        clearInterval(timer3);
        clearInterval(timer4);
      };
    }
  }, [statsInView]);

  return (
    <>
      <Navbar />
      <main className="home">
        {/* HERO SECTION */}
        <section className="hero-section">
          <div className="hero-container">
            <div className="hero-content">
              <h1 className="hero-title">
                Exclusive HR & <br />TPO Meetup
              </h1>
              <p className="hero-subtitle">
                Where Vision Meets Action. Where Talent Meets Opportunity.
              </p>
              <p className="hero-details">
                28 November 2025 | 4:30 PM Onwards | Mangalore
              </p>
              <button className="hero-button" onClick={handleRegisterClick}>
                Secure Your Seat Now
              </button>
            </div>
            <div className="hero-image">
              <img src="/clock1.png" alt="Clock Tower" />
            </div>
          </div>
        </section>

        {/* ABOUT INSYNC MANGALORE SECTION */}
        <motion.section 
          id="about"
          className="about-section"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="about-container">
            <h2 className="about-title">
              About InSync Mangalore
            </h2>
            
            <div className="about-content-wrapper">
              <div className="about-image">
                <img src="/Networking1.png" alt="InSync Mangalore" />
              </div>
              
              <div className="about-content">
                <p className="about-text">
                  InSync Mangalore is an initiative to transform the city into a next-generation talent hub by connecting HR leaders, Training & Placement Officers, and educational institutions. It bridges the gap between academia and industry through collaboration, networking, and innovation, fostering a strong ecosystem for education and recruitment across coastal Karnataka.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* OUR NETWORK SO FAR SECTION */}
        <section className="network-section">
          <div className="network-container">
            <h2 className="network-title">Our Network So Far</h2>
            <p className="network-intro">
              InSync is not just an event. It's <strong>a working network</strong> of HR leaders, TPOs, and
              institutions committed to improving employability through collaboration.
            </p>
            <p className="network-text">
              From InSync 1.0 (Bengaluru) to our regional chapters, we continue to bring together
              decision-makers who shape hiring, training, and talent development across
              campuses and companies.
            </p>

            {/* Horizontal Scrolling Images */}
            <div className="network-images">
              <div className="network-scroll-container">
                <div className="network-scroll-track">
                  <img src="/part.webp" alt="Networking Event" />
                  <img src="/Networking1.png" alt="Professional Networking" />
                  <img src="/Networking2.webp" alt="Business Connections" />
                  <img src="/Networking3.webp" alt="Industry Meetup" />
                  <img src="/Networking4.webp" alt="Career Development" />
                  <img src="/Networking5.webp" alt="Corporate Networking" />
                  {/* Duplicate for seamless loop */}
                  <img src="/Networking.png" alt="Networking Event" />
                  <img src="/Networking1.png" alt="Professional Networking" />
                  <img src="/Networking2.webp" alt="Business Connections" />
                  <img src="/Networking3.webp" alt="Industry Meetup" />
                  <img src="/Networking4.webp" alt="Career Development" />
                  <img src="/Networking5.webp" alt="Corporate Networking" />
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="network-stats" ref={statsRef}>
              <div className="network-stat-item">
                <h3>{speakersCount}+</h3>
                <p className="stat-label">Speakers</p>
                <p className="stat-sublabel">industry experts</p>
              </div>
              <div className="network-stat-item">
                <h3>{participantsCount}+</h3>
                <p className="stat-label">Participants</p>
                <p className="stat-sublabel">HR leaders & TPOs</p>
              </div>
              <div className="network-stat-item">
                <h3>{institutionsCount}+</h3>
                <p className="stat-label">Institutions</p>
                <p className="stat-sublabel">from leading colleges</p>
              </div>
              <div className="network-stat-item">
                <h3>{corporateCount}+</h3>
                <p className="stat-label">Corporate Partners</p>
                <p className="stat-sublabel">from global giants to startups</p>
              </div>
            </div>
          </div>
        </section>

{/* ---------- WHY YOU CAN'T MISS THIS SECTION ---------- */}
<section className="why-miss-section">
  <div className="why-miss-container">
    <h2 className="why-miss-title">Why You Can't Miss This</h2>
    <p className="why-miss-subtitle">
      InSync Nexus is not another conference. It's a strategic
      meeting point for institutions and industry to align on talent,
      hiring, and future skills.
    </p>

    <div className="why-miss-scroll-wrapper">
      <div className="why-miss-scroll-track" ref={scrollTrackRef}>
        {/* Card 1 - Exclusive Networking */}
        <div className="why-miss-card">
          <div className="card-image">
            <img src="/why.png" alt="Exclusive Networking" />
          </div>
          <div className="card-overlay">
            <h3>Exclusive Networking</h3>
            <p>
              Meet 50+ institutions and 30+ companies in one place. No cold
              emails. No long follow-ups. Direct access.
            </p>
          </div>
        </div>

        {/* Card 2 - Shape the Future */}
        <div className="why-miss-card">
          <div className="card-image">
            <img src="/shape1.jpg" alt="Shape the Future" />
          </div>
          <div className="card-overlay">
            <h3>Shape the Future</h3>
            <p>
              Work together to define what future-ready talent should look like. Real
              input. Real outcomes.
            </p>
          </div>
        </div>

        {/* Card 3 - Build Partnerships */}
        <div className="why-miss-card">
          <div className="card-image">
            <img src="/build.jpg" alt="Build Partnerships" />
          </div>
          <div className="card-overlay">
            <h3>Build Partnerships</h3>
            <p>
              Form practical, working collaborations between HR teams,
              TPOs, and campuses — not just MoUs that sit on paper.
            </p>
          </div>
        </div>

        {/* Card 4 - Access Opportunities */}
        <div className="why-miss-card">
          <div className="card-image">
            <img src="/access.png" alt="Access Opportunities" />
          </div>
          <div className="card-overlay">
            <h3>Access Opportunities</h3>
            <p>
              Unlock placement pipelines, internships, live projects, and
              recruitment-ready student pools with immediate impact.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


      {/* BE A PART OF THE CHANGE SECTION */}
      {/* <section className="part-change">
        <div className="part-container">
          <div className="part-text"> */}
           
            {/* <p>
              The InSync Nexus HR & TPO Meetup isn't just another conference. 
              It's a movement — bringing together the most forward-thinking HR leaders, 
              Training & Placement Officers, and institutional heads to transform how India discovers,
               nurtures, and deploys talent.The InSync Nexus HR & TPO Meetup isn't just another conference.
                It's a movement — bringing together the most forward-thinking HR leaders, Training & Placement
                 Officers, and institutional heads to transform how India discovers, nurtures, and deploys talent.
            </p> */}
            {/* <div className="part-buttons">
              <button className="btn btn-orange">Register Now</button>
              <button className="btn btn-gray">Explore the Agenda</button>
            </div> */}
          {/* </div> */}

          {/* <div className="part-image">
            <img
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80"
              alt="Business meeting"
            />
          </div> */}
      {/* //   </div>
      // </section> */}

    {/* AGENDA TIMELINE SECTION */}
    <motion.section 
      className="whats-section"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <motion.h2 
        className="whats-title"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        What's in It for You
      </motion.h2>

      <div className="whats-grid">
        {/* HR Leaders & Corporates */}
        <motion.div 
          className="whats-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ scale: 1.03, y: -5 }}
          viewport={{ once: true }}
        >
          <div className="whats-icon-container">
            <FaBriefcase className="whats-icon" />
          </div>
          <h3 className="whats-heading">For HR Leaders & Corporates</h3>
          <ul className="whats-list">
            <li>
              Meet your next talent pipeline engage directly with 50+ colleges
              and 1000+ placement-ready students.
            </li>
            <li>
              Co-create the future workforce share insights, shape
              skill-building initiatives, and build brand equity.
            </li>
            <li>
              Expand your influence join a network of decision-makers driving
              talent innovation across India.
            </li>
          </ul>
        </motion.div>

        {/* TPOs & Institutions */}
        <motion.div 
          className="whats-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          whileHover={{ scale: 1.03, y: -5 }}
          viewport={{ once: true }}
        >
          <div className="whats-icon-container">
            <FaGraduationCap className="whats-icon" />
          </div>
          <h3 className="whats-heading">For TPOs & Institutions</h3>
          <ul className="whats-list">
            <li>
              Get direct access to top HRs from India’s leading organizations.
            </li>
            <li>
              Build bridges for placements, internships, and collaborative
              projects.
            </li>
            <li>
              Position your institution as a frontrunner in employability and
              industry readiness.
            </li>
          </ul>
        </motion.div>
      </div>
    </motion.section>
    

    {/*vision*/}
    <motion.section 
      className="vision-section"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="vision-container">
        {/* LEFT: The Vision */}
        <motion.div 
          className="vision-left"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div className="vision-title">
            <div className="vision-icon-box">
              <FaBullseye className="vision-icon" />
            </div>
            <h2>The Vision</h2>
          </div>

          <p>
            We're on a mission to make{" "}
            <strong>Mangalore India’s next big Talent Hub.</strong>
          </p>
          <p>
            By uniting industry leaders and institutions, we're not just closing
            the skill gap — we're opening doors to a new era of regional growth,
            innovation, and opportunity.
          </p>
          <p>
            <strong>
              Be part of the community that's redefining the future of
              employability.
            </strong>
          </p>
        </motion.div>

        {/* RIGHT: Expected Outcomes */}
        <motion.div 
          className="vision-right"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h3>Expected Outcomes</h3>
          <ul>
            <li>
              <FaCheckCircle className="check-icon" />
              A powerful HR–TPO ecosystem built on trust and collaboration
            </li>
            <li>
              <FaCheckCircle className="check-icon" />
              New internship and placement opportunities for students
            </li>
            <li>
              <FaCheckCircle className="check-icon" />
              Long-term partnerships between institutions and industry
            </li>
            <li>
              <FaCheckCircle className="check-icon" />
              A recognized, connected Mangalore Talent Network
            </li>
          </ul>
        </motion.div>
      </div>
    </motion.section>
    {/*--------SPEAKER----------*/}

    <motion.section 
      className="speaker-section"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      {/* Header */}
      <div className="speaker-header">
        <div className="speaker-badge"></div>
        <h1>Speaker </h1>
      </div>

      {/* Card */}
      <motion.div 
        className="speaker-card"
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        whileHover={{ scale: 1.02, y: -5 }}
        viewport={{ once: true }}
      >
        <div className="speaker-info">
          <h3>David Holmes</h3>
          <p className="speaker-topic">Startup Strategies</p>
          <p className="speaker-desc">
            Join David and many more changemakers shaping the future of talent
            at InSync Nexus.
          </p>
        </div>

        <div className="speaker-image">
          <img src="/Speaker.webp" alt="David Holmes" />
        </div>
      </motion.div>
    </motion.section>

    {/* AGENDA SECTION */}
    <div id="agenda">
      <AgendaSection />
    </div>



      {/* PARTNERS SECTION */}
      <motion.section 
        id="partners"
        className="partners-section"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <motion.h1 
          className="partners-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Partners
        </motion.h1>
        
        <div className="partners-container">
          {/* Row 1: Hosted By + Organized By */}
          <div className="partner-row">
            <motion.div 
              className="partner-category-section"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="partner-category-heading">Hosted By</h3>
              <div className="partner-logos-row">
                <motion.div 
                  className="partner-item"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  whileHover={{ scale: 1.05 }}
                  viewport={{ once: true }}
                >
                  <a href="https://www.cii.in/" target="_blank" rel="noopener noreferrer">
                    <img src="confoderence.png" alt="Confederation of Indian Industry" />
                  </a>
                </motion.div>
              </div>
            </motion.div>

            <motion.div 
              className="partner-category-section"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="partner-category-heading">Organized By</h3>
              <div className="partner-logos-row">
                <motion.div 
                  className="partner-item"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  whileHover={{ scale: 1.05 }}
                  viewport={{ once: true }}
                >
                  <a href="https://inunity.in/" target="_blank" rel="noopener noreferrer">
                    <img src="inunit.png" alt="Inunity" />
                  </a>
                  
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Row 2: Industrial Partner + Institution Partner */}
          <div className="partner-row">
            <motion.div 
              className="partner-category-section"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h3 className="partner-category-heading">Industrial Partner</h3>
              <div className="partner-logos-row">
                <motion.div 
                  className="partner-item"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  whileHover={{ scale: 1.05 }}
                  viewport={{ once: true }}
                >
                  <a href="https://globalhrcommunity.com/" target="_blank" rel="noopener noreferrer">
                    <img src="ghrc.png" alt="Global HR Community" />
                  </a>
                  
                </motion.div>
                
                <motion.div 
                  className="partner-item"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                  viewport={{ once: true }}
                >
                  <a href="https://karnatakadigital.in/" target="_blank" rel="noopener noreferrer">
                    <img src="kdem.png" alt="Karnataka Digital Mission" style={{ height: '140px', width: '150px' }} />
                  </a>
                  
                  
                </motion.div>
              </div>
            </motion.div>

            <motion.div 
              className="partner-category-section"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h3 className="partner-category-heading">Institution Partner</h3>
              <div className="partner-logos-row">
                <motion.div 
                  className="partner-item"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  whileHover={{ scale: 1.05 }}
                  viewport={{ once: true }}
                >
                  <a href="https://www.sahyadri.edu.in/" target="_blank" rel="noopener noreferrer">
                    <img src="logosa.svg" alt="Sahyadri College" />
                  </a>
                  
                </motion.div>
                
                <motion.div 
                  className="partner-item"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  whileHover={{ scale: 1.05 }}
                  viewport={{ once: true }}
                >
                  <a href="https://vtu.ac.in/" target="_blank" rel="noopener noreferrer">
                    <img src="vtu.png" alt="VTU Belagavi" />
                  </a>
                 
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* POTENTIAL INDUSTRY INVITEES SECTION */}
      <motion.section 
        className="industry-invitees-section"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <motion.h1 
          className="industry-invitees-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Potential Industry Invitees
        </motion.h1>
        
        <div className="industry-invitees-container">
          {/* Row 1 - Right to Left */}
          <div className="industry-invitees-row-1">
            <div className="industry-invitees-track-1">
              {/* First set of logos */}
              <div className="invitee-logo">
                <img src="/Industrialpartners/A.webp" alt="Industry Partner A" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/B.webp" alt="Industry Partner B" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/C.webp" alt="Industry Partner C" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/1.webp" alt="Industry Partner 1" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/2.webp" alt="Industry Partner 2" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/3.webp" alt="Industry Partner 3" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/4.webp" alt="Industry Partner 4" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/5.webp" alt="Industry Partner 5" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/6.webp" alt="Industry Partner 6" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/7.webp" alt="Industry Partner 7" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/8.webp" alt="Industry Partner 8" />
              </div>
              
              {/* Duplicate for seamless loop */}
              <div className="invitee-logo">
                <img src="/Industrialpartners/A.webp" alt="Industry Partner A" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/B.webp" alt="Industry Partner B" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/C.webp" alt="Industry Partner C" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/1.webp" alt="Industry Partner 1" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/2.webp" alt="Industry Partner 2" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/3.webp" alt="Industry Partner 3" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/4.webp" alt="Industry Partner 4" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/5.webp" alt="Industry Partner 5" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/6.webp" alt="Industry Partner 6" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/7.webp" alt="Industry Partner 7" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/8.webp" alt="Industry Partner 8" />
              </div>
            </div>
          </div>

          {/* Row 2 - Left to Right */}
          <div className="industry-invitees-row-2">
            <div className="industry-invitees-track-2">
              {/* Second set of logos */}
              <div className="invitee-logo">
                <img src="/Industrialpartners/D.webp" alt="Industry Partner D" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/E.webp" alt="Industry Partner E" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/F.webp" alt="Industry Partner F" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/9.webp" alt="Industry Partner 9" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/10.webp" alt="Industry Partner 10" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/11.webp" alt="Industry Partner 11" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/12.webp" alt="Industry Partner 12" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/13.webp" alt="Industry Partner 13" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/14.webp" alt="Industry Partner 14" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/15.webp" alt="Industry Partner 15" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/16.webp" alt="Industry Partner 16" />
              </div>
              
              {/* Duplicate for seamless loop */}
              <div className="invitee-logo">
                <img src="/Industrialpartners/D.webp" alt="Industry Partner D" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/E.webp" alt="Industry Partner E" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/F.webp" alt="Industry Partner F" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/9.webp" alt="Industry Partner 9" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/10.webp" alt="Industry Partner 10" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/11.webp" alt="Industry Partner 11" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/12.webp" alt="Industry Partner 12" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/13.webp" alt="Industry Partner 13" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/14.webp" alt="Industry Partner 14" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/15.webp" alt="Industry Partner 15" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/16.webp" alt="Industry Partner 16" />
              </div>
            </div>
          </div>

          {/* Row 3 - Right to Left */}
          <div className="industry-invitees-row-3">
            <div className="industry-invitees-track-3">
              {/* Third set of logos */}
              <div className="invitee-logo">
                <img src="/Industrialpartners/G.webp" alt="Industry Partner G" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/H.webp" alt="Industry Partner H" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/I.webp" alt="Industry Partner I" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/17.webp" alt="Industry Partner 17" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/18.webp" alt="Industry Partner 18" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/19.webp" alt="Industry Partner 19" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/20.webp" alt="Industry Partner 20" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/21.webp" alt="Industry Partner 21" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/22.webp" alt="Industry Partner 22" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/23.webp" alt="Industry Partner 23" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/25.webp" alt="Industry Partner 25" />
              </div>
              
              {/* Duplicate for seamless loop */}
              <div className="invitee-logo">
                <img src="/Industrialpartners/G.webp" alt="Industry Partner G" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/H.webp" alt="Industry Partner H" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/I.webp" alt="Industry Partner I" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/17.webp" alt="Industry Partner 17" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/18.webp" alt="Industry Partner 18" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/19.webp" alt="Industry Partner 19" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/20.webp" alt="Industry Partner 20" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/21.webp" alt="Industry Partner 21" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/22.webp" alt="Industry Partner 22" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/23.webp" alt="Industry Partner 23" />
              </div>
              <div className="invitee-logo">
                <img src="/Industrialpartners/25.webp" alt="Industry Partner 25" />
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* IMPACT SECTION - MODERN DESIGN */}
      <section id="contact" className="cta-section">
      <div className="cta-content">
        <h2>Seats Are Limited — Secure Yours Now!</h2>
        <p className="cta-subtext">
          Join 35+ Institutions and 35+ Corporates shaping India's employability future.
        </p>
        <p className="cta-small">
          Because the future of talent starts with those who show up.
        </p>

        <div className="cta-contact">
          <span> events@inunity.in</span>
          <span> +91 96069 93969</span>
        </div>

        <button className="cta-button"onClick={handleRegisterClick}>Register Now →</button>
      </div>

      <footer className="main-footer">
        <div className="footer-top">
          <div className="footer-left">
            <img src="/logo11.png" alt="InSync Logo" className="footer-logo" />
          </div>
          
          <div className="footer-right">
            <h3 className="footer-contact-title">Contact</h3>
            <div className="footer-contact-item">
              <span className="footer-contact-text">+91 96069 93969</span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-text">events@inunity.in</span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-text">Sahyadri College of Engineering & Management, Mangaluru-575007</span>
            </div>
          </div>
        </div>
        
        <hr className="footer-divider" />
        
        <div className="footer-bottom">
          <div className="footer-bottom-left">
            <p> 2025. All rights reserved.</p>
          </div>
          
          <div className="footer-bottom-center">
            <p>Built & Designed by <a href="https://www.brandandbrandz.com/" target="_blank" rel="noopener noreferrer" className="brandz-link">Brand&Brandz</a></p>
          </div>
          
          <div className="footer-bottom-right">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </footer>
    </section>
      {/* FOOTER - STAY IN TOUCH */}
      {/* <footer className="stayintouch">
        <div className="stay-content">
          <h2>Let’s Stay In Touch</h2>
          <p className="stay-sub">See you at InSync Nexus!</p>
          <p className="stay-desc">
            Together, let’s align talent with opportunity and create the future of employability.
          </p>

          <div className="stay-buttons">
            <button className="stay-btn stay-register">Register Now</button>
            <button className="stay-btn stay-contact">Contact Us</button>
          </div>
        </div>

        <div className="stay-footer">
          <p>Built & Maintained by </p>
        </div>
      </footer> */}
      </main>
    </>
  );
};

export default Home;
