import { useState } from 'react'
import './GuestAlert.css'

const GuestAlert = ({ guestId, onSignUp }) => {
  const [isVisible, setIsVisible] = useState(true)
  
  if (!isVisible) return null

  return (
    <div className="guest-alert animate-slideIn">
      <div className="guest-alert-content">
        <div className="guest-alert-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        </div>
        <div className="guest-alert-text">
          <h4>Guest Session Active</h4>
          <p>
            <span className="guest-id-label">Your Guest ID:</span> 
            <code className="guest-id-code">{guestId}</code>
          </p>
          <p className="guest-limitations">
            Save this ID to access your URLs later. Sign up to unlock QR codes, analytics, and more features.
          </p>
        </div>
        <div className="guest-alert-actions">
          <button onClick={onSignUp} className="btn-primary guest-signup-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="8.5" cy="7" r="4"/>
              <line x1="20" y1="8" x2="20" y2="14"/>
              <line x1="23" y1="11" x2="17" y2="11"/>
            </svg>
            Sign Up
          </button>
          <button 
            onClick={() => setIsVisible(false)} 
            className="btn-ghost guest-dismiss-btn"
            aria-label="Dismiss alert"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

export default GuestAlert