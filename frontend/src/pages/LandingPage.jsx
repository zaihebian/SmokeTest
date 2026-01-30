import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { projectApi, trackingApi, leadApi, chatApi, getOrCreateVisitorId } from '../api'
import AIChatBox from '../components/AIChatBox'
import '../styles/landing.css'

function LandingPage() {
  const { projectId } = useParams()
  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [showChat, setShowChat] = useState(false)
  const [visitorId] = useState(getOrCreateVisitorId)

  useEffect(() => {
    loadProject()
  }, [projectId])

  useEffect(() => {
    // Track visit when page loads
    if (project && visitorId) {
      trackingApi.trackVisit(projectId, visitorId).catch(console.error)
    }
  }, [project, visitorId, projectId])

  async function loadProject() {
    try {
      const data = await projectApi.get(projectId)
      setProject(data)
    } catch (error) {
      console.error('Failed to load project:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCTAClick = () => {
    trackingApi.trackClick(projectId, visitorId).catch(console.error)
    setShowChat(true)
  }

  const handleEmailSubmit = async (e) => {
    e.preventDefault()
    if (!email || submitting) return

    setSubmitting(true)
    try {
      await leadApi.capture(projectId, email, visitorId)
      setSubmitted(true)
    } catch (error) {
      console.error('Failed to submit email:', error)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="landing-loading">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="landing-error">
        <h1>Project Not Found</h1>
        <p>This landing page doesn't exist or has been removed.</p>
      </div>
    )
  }

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="landing-hero">
        <div className="landing-hero-content">
          <div className="landing-badge">✨ Now Available</div>
          <h1 className="landing-headline">{project.headline}</h1>
          <p className="landing-value">{project.value_text}</p>
          
          {!submitted ? (
            <form onSubmit={handleEmailSubmit} className="landing-form">
              <div className="landing-input-group">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="landing-input"
                  required
                />
                <button 
                  type="submit" 
                  className="landing-btn"
                  disabled={submitting}
                >
                  {submitting ? 'Sending...' : 'Get Early Access'}
                </button>
              </div>
              <p className="landing-hint">Join the waitlist - no spam, unsubscribe anytime</p>
            </form>
          ) : (
            <div className="landing-success">
              <div className="success-icon">🎉</div>
              <h3>You're on the list!</h3>
              <p>We'll be in touch soon with exclusive updates.</p>
            </div>
          )}

          <button 
            className="landing-cta-secondary"
            onClick={handleCTAClick}
          >
            <span>💬</span>
            Have questions? Chat with us
          </button>
        </div>

        {/* Background Elements */}
        <div className="landing-glow glow-1"></div>
        <div className="landing-glow glow-2"></div>
      </section>

      {/* Features Preview */}
      <section className="landing-features">
        <div className="landing-container">
          <div className="features-preview">
            <div className="feature-item">
              <span className="feature-check">✓</span>
              <span>Quick Setup</span>
            </div>
            <div className="feature-item">
              <span className="feature-check">✓</span>
              <span>No Technical Skills Required</span>
            </div>
            <div className="feature-item">
              <span className="feature-check">✓</span>
              <span>24/7 Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="landing-social-proof">
        <div className="landing-container">
          <p className="social-text">Trusted by innovative businesses worldwide</p>
          <div className="social-logos">
            <span className="logo-placeholder">Company A</span>
            <span className="logo-placeholder">Company B</span>
            <span className="logo-placeholder">Company C</span>
          </div>
        </div>
      </section>

      {/* AI Chat */}
      {showChat && (
        <AIChatBox
          projectId={projectId}
          visitorId={visitorId}
          onClose={() => setShowChat(false)}
        />
      )}
    </div>
  )
}

export default LandingPage
