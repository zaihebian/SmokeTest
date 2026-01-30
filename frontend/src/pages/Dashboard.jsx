import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { projectApi, reportApi, leadApi } from '../api'
import '../styles/dashboard.css'

function Dashboard() {
  const { projectId } = useParams()
  const [project, setProject] = useState(null)
  const [report, setReport] = useState(null)
  const [leads, setLeads] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    loadData()
  }, [projectId])

  async function loadData() {
    try {
      const [projectData, reportData, leadsData] = await Promise.all([
        projectApi.get(projectId),
        reportApi.getConversion(projectId),
        leadApi.getByProject(projectId),
      ])
      setProject(projectData)
      setReport(reportData)
      setLeads(leadsData)
    } catch (error) {
      console.error('Failed to load data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="dashboard-error">
        <h1>Project Not Found</h1>
        <Link to="/" className="btn btn-primary">Go Home</Link>
      </div>
    )
  }

  return (
    <div className="dashboard-page">
      {/* Header */}
      <header className="dashboard-header">
        <div className="dashboard-container">
          <div className="header-top">
            <Link to="/" className="back-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
              Back to Projects
            </Link>
            <Link 
              to={`/landing/${projectId}`} 
              target="_blank"
              className="btn btn-secondary btn-sm"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                <polyline points="15 3 21 3 21 9"/>
                <line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
              View Landing Page
            </Link>
          </div>
          
          <div className="header-content">
            <div className="project-badge">#{projectId}</div>
            <h1>{project.headline}</h1>
            <p>{project.value_text}</p>
          </div>
        </div>
      </header>

      {/* Stats Grid */}
      <section className="dashboard-stats">
        <div className="dashboard-container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon stat-visits">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
              </div>
              <div className="stat-value">{report?.visits || 0}</div>
              <div className="stat-label">Page Visits</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon stat-clicks">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5"/>
                </svg>
              </div>
              <div className="stat-value">{report?.clicks || 0}</div>
              <div className="stat-label">CTA Clicks</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon stat-leads">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
              <div className="stat-value">{report?.leads || 0}</div>
              <div className="stat-label">Leads Captured</div>
            </div>
            
            <div className="stat-card highlight">
              <div className="stat-icon stat-conversion">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                  <polyline points="17 6 23 6 23 12"/>
                </svg>
              </div>
              <div className="stat-value">{report?.conversion_rate || 0}%</div>
              <div className="stat-label">Conversion Rate</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon stat-chats">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
              </div>
              <div className="stat-value">{report?.chat_sessions || 0}</div>
              <div className="stat-label">Chat Sessions</div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="dashboard-content">
        <div className="dashboard-container">
          <div className="tabs">
            <button 
              className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </button>
            <button 
              className={`tab ${activeTab === 'leads' ? 'active' : ''}`}
              onClick={() => setActiveTab('leads')}
            >
              Leads ({leads.length})
            </button>
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="tab-content">
              <div className="overview-grid">
                {/* Project Details */}
                <div className="card">
                  <h3>Project Details</h3>
                  <div className="detail-list">
                    <div className="detail-item">
                      <span className="detail-label">Created</span>
                      <span className="detail-value">
                        {new Date(project.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Target Customer</span>
                      <span className="detail-value">{project.target_customer}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Value Promise</span>
                      <span className="detail-value">{project.value_promise}</span>
                    </div>
                  </div>
                </div>

                {/* Funnel */}
                <div className="card">
                  <h3>Conversion Funnel</h3>
                  <div className="funnel">
                    <div className="funnel-step">
                      <div className="funnel-bar" style={{ width: '100%' }}>
                        <span>{report?.visits || 0}</span>
                      </div>
                      <span className="funnel-label">Visits</span>
                    </div>
                    <div className="funnel-step">
                      <div 
                        className="funnel-bar" 
                        style={{ 
                          width: `${report?.visits ? (report.clicks / report.visits * 100) : 0}%`,
                          minWidth: report?.clicks ? '20%' : '0'
                        }}
                      >
                        <span>{report?.clicks || 0}</span>
                      </div>
                      <span className="funnel-label">Clicks</span>
                    </div>
                    <div className="funnel-step">
                      <div 
                        className="funnel-bar funnel-highlight" 
                        style={{ 
                          width: `${report?.visits ? (report.submissions / report.visits * 100) : 0}%`,
                          minWidth: report?.submissions ? '20%' : '0'
                        }}
                      >
                        <span>{report?.submissions || 0}</span>
                      </div>
                      <span className="funnel-label">Submissions</span>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="card">
                  <h3>Quick Actions</h3>
                  <div className="actions-list">
                    <button 
                      className="action-btn"
                      onClick={() => {
                        const url = `${window.location.origin}/landing/${projectId}`
                        navigator.clipboard.writeText(url)
                        alert('Link copied!')
                      }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                      </svg>
                      Copy Landing Page Link
                    </button>
                    <button 
                      className="action-btn"
                      onClick={() => loadData()}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="23 4 23 10 17 10"/>
                        <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
                      </svg>
                      Refresh Data
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Leads Tab */}
          {activeTab === 'leads' && (
            <div className="tab-content">
              {leads.length === 0 ? (
                <div className="empty-leads">
                  <div className="empty-icon">📧</div>
                  <h3>No leads yet</h3>
                  <p>Share your landing page to start collecting leads</p>
                </div>
              ) : (
                <div className="leads-table-container">
                  <table className="leads-table">
                    <thead>
                      <tr>
                        <th>Email</th>
                        <th>Visitor ID</th>
                        <th>Captured At</th>
                      </tr>
                    </thead>
                    <tbody>
                      {leads.map((lead) => (
                        <tr key={lead.id}>
                          <td className="lead-email">{lead.email}</td>
                          <td className="lead-visitor">{lead.visitor_id || '-'}</td>
                          <td className="lead-date">
                            {new Date(lead.created_at).toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Dashboard
