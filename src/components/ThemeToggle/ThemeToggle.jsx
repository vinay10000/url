import { useState } from 'react'
import { useTheme } from '../../context/ThemeContext'
import './ThemeToggle.css'

const ThemeToggle = () => {
  const { currentTheme, themes, switchTheme } = useTheme()
  const [isOpen, setIsOpen] = useState(false)

  const handleThemeSelect = (themeName) => {
    switchTheme(themeName)
    setIsOpen(false)
  }

  return (
    <div className="theme-toggle">
      <button
        className="theme-toggle-btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Change theme"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="5"/>
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
        </svg>
      </button>

      {isOpen && (
        <>
          <div className="theme-overlay" onClick={() => setIsOpen(false)} />
          <div className="theme-dropdown">
            <div className="theme-dropdown-header">
              <span>Choose Theme</span>
            </div>
            <div className="theme-options">
              {Object.entries(themes).map(([key, theme]) => (
                <button
                  key={key}
                  className={`theme-option ${currentTheme === key ? 'active' : ''}`}
                  onClick={() => handleThemeSelect(key)}
                >
                  <div className="theme-preview">
                    <div 
                      className="theme-color-primary" 
                      style={{ backgroundColor: theme.colors.primary }}
                    />
                    <div 
                      className="theme-color-surface" 
                      style={{ backgroundColor: theme.colors.surface }}
                    />
                    <div 
                      className="theme-color-background" 
                      style={{ backgroundColor: theme.colors.background }}
                    />
                  </div>
                  <span className="theme-name">{theme.name}</span>
                  {currentTheme === key && (
                    <svg className="theme-check" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20,6 9,17 4,12"/>
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default ThemeToggle