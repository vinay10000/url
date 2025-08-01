import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

export const themes = {
  light: {
    name: 'Light',
    colors: {
      primary: '#6366f1',
      primaryHover: '#5855eb',
      secondary: '#f1f5f9',
      background: '#ffffff',
      surface: '#f8fafc',
      surfaceHover: '#f1f5f9',
      text: '#0f172a',
      textSecondary: '#64748b',
      textMuted: '#94a3b8',
      border: '#e2e8f0',
      borderHover: '#cbd5e1',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
      shadow: 'rgba(0, 0, 0, 0.1)',
      shadowHover: 'rgba(0, 0, 0, 0.15)',
    }
  },
  dark: {
    name: 'Dark',
    colors: {
      primary: '#6366f1',
      primaryHover: '#7c3aed',
      secondary: '#1e293b',
      background: '#0f172a',
      surface: '#1e293b',
      surfaceHover: '#334155',
      text: '#f8fafc',
      textSecondary: '#cbd5e1',
      textMuted: '#64748b',
      border: '#334155',
      borderHover: '#475569',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
      shadow: 'rgba(0, 0, 0, 0.3)',
      shadowHover: 'rgba(0, 0, 0, 0.4)',
    }
  },
  midnight: {
    name: 'Midnight',
    colors: {
      primary: '#8b5cf6',
      primaryHover: '#7c3aed',
      secondary: '#1a1a2e',
      background: '#0f0f23',
      surface: '#16213e',
      surfaceHover: '#1a1a2e',
      text: '#eee6ff',
      textSecondary: '#c4b5fd',
      textMuted: '#6b7280',
      border: '#374151',
      borderHover: '#4b5563',
      success: '#34d399',
      warning: '#fbbf24',
      error: '#f87171',
      shadow: 'rgba(0, 0, 0, 0.5)',
      shadowHover: 'rgba(0, 0, 0, 0.6)',
    }
  },
  ocean: {
    name: 'Ocean',
    colors: {
      primary: '#0ea5e9',
      primaryHover: '#0284c7',
      secondary: '#e0f2fe',
      background: '#f0f9ff',
      surface: '#ffffff',
      surfaceHover: '#e0f2fe',
      text: '#0c4a6e',
      textSecondary: '#0369a1',
      textMuted: '#64748b',
      border: '#bae6fd',
      borderHover: '#7dd3fc',
      success: '#059669',
      warning: '#d97706',
      error: '#dc2626',
      shadow: 'rgba(14, 165, 233, 0.1)',
      shadowHover: 'rgba(14, 165, 233, 0.15)',
    }
  },
  forest: {
    name: 'Forest',
    colors: {
      primary: '#059669',
      primaryHover: '#047857',
      secondary: '#ecfdf5',
      background: '#f0fdf4',
      surface: '#ffffff',
      surfaceHover: '#ecfdf5',
      text: '#064e3b',
      textSecondary: '#065f46',
      textMuted: '#6b7280',
      border: '#bbf7d0',
      borderHover: '#86efac',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
      shadow: 'rgba(5, 150, 105, 0.1)',
      shadowHover: 'rgba(5, 150, 105, 0.15)',
    }
  },
  pitchBlack: {
    name: 'Pitch Black',
    colors: {
      primary: '#ffffff',
      primaryHover: '#e5e5e5',
      secondary: '#111111',
      background: '#000000',
      surface: '#0a0a0a',
      surfaceHover: '#1a1a1a',
      text: '#ffffff',
      textSecondary: '#cccccc',
      textMuted: '#888888',
      border: '#333333',
      borderHover: '#555555',
      success: '#00ff00',
      warning: '#ffff00',
      error: '#ff0000',
      shadow: 'rgba(255, 255, 255, 0.1)',
      shadowHover: 'rgba(255, 255, 255, 0.2)',
    }
  }
}

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('midnight')

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme && themes[savedTheme]) {
      setCurrentTheme(savedTheme)
    }
  }, [])

  useEffect(() => {
    const theme = themes[currentTheme]
    const root = document.documentElement

    // Apply CSS custom properties
    Object.entries(theme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value)
    })

    localStorage.setItem('theme', currentTheme)
  }, [currentTheme])

  const switchTheme = (themeName) => {
    if (themes[themeName]) {
      setCurrentTheme(themeName)
    }
  }

  const value = {
    currentTheme,
    theme: themes[currentTheme],
    themes,
    switchTheme
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}