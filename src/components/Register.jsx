import "./Register.css";

const Register = () => {
  const handleRegisterClick = () => {
    window.open('https://tally.so/r/mKvVag', '_blank');
  };

  return (
    <section className="register-section">
      <div className="register-container">
        <h1>
          <span className="highlight">InSync Nexus</span> Registration
        </h1>
        
        <div className="registration-info">
          <div className="info-content">
            <h2>Ready to Join InSync Nexus?</h2>
            <p className="event-description">
              Secure your seat at the most anticipated tech networking event of the year. 
              Connect with industry leaders, explore cutting-edge innovations, and expand your professional network.
            </p>
            
            <div className="event-highlights">
              <div className="highlight-item">
                <span className="icon">🎆</span>
                <span>Exclusive Industry Insights</span>
              </div>
              <div className="highlight-item">
                <span className="icon">🤝</span>
                <span>Premium Networking Opportunities</span>
              </div>
              <div className="highlight-item">
                <span className="icon">🏆</span>
                <span>Expert-Led Sessions</span>
              </div>
              <div className="highlight-item">
                <span className="icon">🎁</span>
                <span>Exclusive Swag & Prizes</span>
              </div>
            </div>
            
            <button 
              onClick={handleRegisterClick}
              className="register-btn-main"
            >
              <span className="btn-text">Secure Your Seat</span>
              <span className="btn-arrow">→</span>
            </button>
            
            <p className="register-note">
              🔒 Secure registration powered by Tally
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Register;
