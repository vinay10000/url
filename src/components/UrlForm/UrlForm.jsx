import { useState } from 'react'
import { isValidUrl, normalizeUrl } from '../../utils/urlUtils'
import { useToast } from '../../hooks/useToast'
import './UrlForm.css'

const UrlForm = ({ onSubmit, isLoading }) => {
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')
  const { showError } = useToast()

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!url.trim()) {
      const errorMsg = 'Please enter a URL'
      setError(errorMsg)
      showError(errorMsg)
      return
    }

    // Normalize the URL (add https:// if missing)
    const normalizedUrl = normalizeUrl(url)

    if (!isValidUrl(normalizedUrl)) {
      const errorMsg = 'Please enter a valid URL'
      setError(errorMsg)
      showError(errorMsg)
      return
    }

    onSubmit(normalizedUrl)
    setUrl('')
    setError('')
  }

  const handleInputChange = (e) => {
    setUrl(e.target.value)
    if (error) setError('') // Clear error when user starts typing
  }

  return (
    <div className="url-form-section">
      <div className="form-container">
        <form onSubmit={handleSubmit} className="url-form">
          <div className="input-group">
            <div className="input-wrapper">
              <svg className="input-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
              </svg>
              <input
                type="text"
                value={url}
                onChange={handleInputChange}
                placeholder="Paste your long URL here..."
                className={`url-input ${error ? 'url-input-error' : ''}`}
                disabled={isLoading}
              />
            </div>
            <button
              type="submit"
              className="btn-primary shorten-btn"
              disabled={isLoading || !url.trim()}
            >
              {isLoading ? (
                <>
                  <svg className="loading-spinner" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 12a9 9 0 11-6.219-8.56"/>
                  </svg>
                  Shortening...
                </>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                  </svg>
                  Shorten URL
                </>
              )}
            </button>
          </div>
          {error && (
            <div className="form-error animate-slideIn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="15" y1="9" x2="9" y2="15"/>
                <line x1="9" y1="9" x2="15" y2="15"/>
              </svg>
              {error}
            </div>
          )}
        </form>
      </div>
    </div>
  )
}

export default UrlForm