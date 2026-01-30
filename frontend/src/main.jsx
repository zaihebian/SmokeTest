import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import CreateProject from './pages/CreateProject'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import './styles/global.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/create" element={<CreateProject />} />
        <Route path="/landing/:projectId" element={<LandingPage />} />
        <Route path="/dashboard/:projectId" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)
