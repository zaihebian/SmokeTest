import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { projectApi } from './api'
import './styles/app.css'

function App() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProjects()
  }, [])

  async function loadProjects() {
    try {
      const data = await projectApi.list()
      setProjects(data)
    } catch (error) {
      console.error('Failed to load projects:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">🚀 Validate Before You Build</div>
          <h1 className="hero-title">
            Smoke Test
            <span className="gradient-text"> Engine</span>
          </h1>
          <p className="hero-subtitle">
            Test if people actually want your product before writing a single line of code.
            Create landing pages, capture leads, and measure real interest in minutes.
          </p>
          <div className="hero-actions">
            <Link to="/create" className="btn btn-primary btn-lg">
              <span>Create New Test</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="hero-float float-1">📊</div>
        <div className="hero-float float-2">💡</div>
        <div className="hero-float float-3">🎯</div>
      </section>

      {/* Features */}
      <section className="features container">
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎨</div>
            <h3>Landing Page</h3>
            <p>Generate a professional landing page from your business description in seconds</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📈</div>
            <h3>Interest Tracking</h3>
            <p>Track visits, clicks, and conversions to measure real market interest</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>AI Chat</h3>
            <p>Qualify leads automatically with intelligent conversation flows</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📋</div>
            <h3>Reports</h3>
            <p>Get clear metrics on conversion rates and lead quality</p>
          </div>
        </div>
      </section>

      {/* Projects List */}
      {projects.length > 0 && (
        <section className="projects-section container">
          <h2>Your Projects</h2>
          <div className="projects-grid">
            {projects.map(project => (
              <div key={project.id} className="project-card">
                <div className="project-header">
                  <span className="project-id">#{project.id}</span>
                  <span className="project-date">
                    {new Date(project.created_at).toLocaleDateString()}
                  </span>
                </div>
                <h3>{project.headline}</h3>
                <p>{project.value_text}</p>
                <div className="project-actions">
                  <Link to={`/landing/${project.id}`} className="btn btn-secondary btn-sm">
                    View Page
                  </Link>
                  <Link to={`/dashboard/${project.id}`} className="btn btn-ghost btn-sm">
                    Dashboard
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Empty State */}
      {!loading && projects.length === 0 && (
        <section className="empty-state container">
          <div className="empty-content">
            <div className="empty-icon">🎯</div>
            <h3>No projects yet</h3>
            <p>Create your first smoke test to validate your business idea</p>
            <Link to="/create" className="btn btn-primary">
              Get Started
            </Link>
          </div>
        </section>
      )}
    </div>
  )
}

export default App
