import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { projectApi } from '../api'
import '../styles/create.css'

function CreateProject() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [formData, setFormData] = useState({
    business_description: '',
    target_customer: '',
    value_promise: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const project = await projectApi.create(formData)
      navigate(`/dashboard/${project.id}`)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const isValid = formData.business_description && 
                  formData.target_customer && 
                  formData.value_promise

  return (
    <div className="create-page">
      <div className="create-container">
        {/* Header */}
        <div className="create-header">
          <Link to="/" className="back-link">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Back
          </Link>
        </div>

        {/* Form Card */}
        <div className="create-card">
          <div className="create-card-header">
            <div className="create-icon">🚀</div>
            <h1>Create Smoke Test</h1>
            <p>Describe your business idea and we'll generate a landing page to test market interest</p>
          </div>

          <form onSubmit={handleSubmit} className="create-form">
            {error && (
              <div className="error-message">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="15" y1="9" x2="9" y2="15"/>
                  <line x1="9" y1="9" x2="15" y2="15"/>
                </svg>
                {error}
              </div>
            )}

            <div className="input-group">
              <label htmlFor="business_description">
                Business Description
                <span className="required">*</span>
              </label>
              <textarea
                id="business_description"
                name="business_description"
                className="textarea"
                placeholder="Describe what your business does. e.g., 'An AI-powered tool that helps restaurants manage reservations and customer feedback through WhatsApp'"
                value={formData.business_description}
                onChange={handleChange}
                rows={4}
              />
              <span className="input-hint">Be specific about what problem you solve and how</span>
            </div>

            <div className="input-group">
              <label htmlFor="target_customer">
                Target Customer
                <span className="required">*</span>
              </label>
              <input
                type="text"
                id="target_customer"
                name="target_customer"
                className="input"
                placeholder="e.g., 'Small to medium restaurants in Ireland'"
                value={formData.target_customer}
                onChange={handleChange}
              />
              <span className="input-hint">Who is your ideal customer?</span>
            </div>

            <div className="input-group">
              <label htmlFor="value_promise">
                Value Promise
                <span className="required">*</span>
              </label>
              <textarea
                id="value_promise"
                name="value_promise"
                className="textarea"
                placeholder="e.g., 'Never miss a booking again. Reduce no-shows by 40% and save 10 hours per week on admin'"
                value={formData.value_promise}
                onChange={handleChange}
                rows={3}
              />
              <span className="input-hint">What's the main benefit for your customers?</span>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary btn-full"
              disabled={!isValid || loading}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Creating...
                </>
              ) : (
                <>
                  Generate Landing Page
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Tips */}
        <div className="tips-section">
          <h3>💡 Tips for a great smoke test</h3>
          <ul>
            <li>Be specific about the problem you solve</li>
            <li>Use language your target customers would use</li>
            <li>Focus on outcomes, not features</li>
            <li>Keep your value promise clear and measurable</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default CreateProject
