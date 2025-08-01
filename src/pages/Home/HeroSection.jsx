import './HeroSection.css'

const HeroSection = ({ user, onSignUp }) => {
  return (
    <header className="hero-section">
      <div className="hero-content">
        <div className="hero-icon">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
          </svg>
        </div>
        <h1 className="hero-title">
          Shorten URLs with <span className="hero-highlight">Style</span>
        </h1>
        <p className="hero-description">
          Transform your long URLs into beautiful, shareable links. 
          Track clicks, manage your links, and share with confidence.
        </p>
        {!user && (
          <div className="hero-cta">
            <p className="cta-text">
              Try it out below! 
              <button onClick={onSignUp} className="cta-link">
                Sign up
              </button> 
              to save and manage your URLs permanently.
            </p>
          </div>
        )}
      </div>
    </header>
  )
}

export default HeroSection