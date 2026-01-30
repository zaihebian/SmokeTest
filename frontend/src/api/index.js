/**
 * Smoke Test Engine - API Service
 */

const API_BASE = '/api';

// Helper function for API calls
async function apiCall(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  };

  const response = await fetch(url, config);
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Unknown error' }));
    throw new Error(error.detail || 'API request failed');
  }
  
  return response.json();
}

// ==================== Project API ====================

export const projectApi = {
  create: (data) => apiCall('/projects', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  
  get: (projectId) => apiCall(`/projects/${projectId}`),
  
  list: () => apiCall('/projects'),
};

// ==================== Tracking API ====================

export const trackingApi = {
  trackEvent: (projectId, visitorId, eventType) => apiCall('/events', {
    method: 'POST',
    body: JSON.stringify({
      project_id: projectId,
      visitor_id: visitorId,
      event_type: eventType,
    }),
  }),
  
  trackVisit: (projectId, visitorId) => 
    trackingApi.trackEvent(projectId, visitorId, 'visit'),
  
  trackClick: (projectId, visitorId) => 
    trackingApi.trackEvent(projectId, visitorId, 'click'),
};

// ==================== Lead API ====================

export const leadApi = {
  capture: (projectId, email, visitorId) => apiCall('/leads', {
    method: 'POST',
    body: JSON.stringify({
      project_id: projectId,
      email: email,
      visitor_id: visitorId,
    }),
  }),
  
  getByProject: (projectId) => apiCall(`/leads/${projectId}`),
};

// ==================== Chat API ====================

export const chatApi = {
  sendMessage: (projectId, visitorId, message) => apiCall('/chat', {
    method: 'POST',
    body: JSON.stringify({
      project_id: projectId,
      visitor_id: visitorId,
      message: message,
    }),
  }),
  
  getHistory: (projectId, visitorId) => 
    apiCall(`/chat/${projectId}/${visitorId}`),
};

// ==================== Report API ====================

export const reportApi = {
  getConversion: (projectId) => apiCall(`/report/${projectId}`),
};

// ==================== Visitor ID Helper ====================

export function getOrCreateVisitorId() {
  let visitorId = localStorage.getItem('smoke_test_visitor_id');
  if (!visitorId) {
    visitorId = 'v_' + Math.random().toString(36).substring(2, 10);
    localStorage.setItem('smoke_test_visitor_id', visitorId);
  }
  return visitorId;
}
