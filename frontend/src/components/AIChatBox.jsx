import { useState, useEffect, useRef } from 'react'
import { chatApi } from '../api'
import '../styles/chat.css'

function AIChatBox({ projectId, visitorId, onClose }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    // Add welcome message
    setMessages([{
      id: 'welcome',
      role: 'ai',
      message: "Hi there! 👋 I'm here to help answer any questions you might have. What would you like to know?",
      timestamp: new Date().toISOString(),
    }])
    
    // Load chat history
    loadHistory()
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  async function loadHistory() {
    try {
      const history = await chatApi.getHistory(projectId, visitorId)
      if (history.length > 0) {
        setMessages(prev => [...prev, ...history])
      }
    } catch (error) {
      console.error('Failed to load chat history:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!input.trim() || loading) return

    const userMessage = input.trim()
    setInput('')
    setLoading(true)

    // Add user message immediately
    const userMsg = {
      id: Date.now().toString(),
      role: 'user',
      message: userMessage,
      timestamp: new Date().toISOString(),
    }
    setMessages(prev => [...prev, userMsg])

    try {
      const response = await chatApi.sendMessage(projectId, visitorId, userMessage)
      
      // Add AI response
      const aiMsg = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        message: response.reply,
        timestamp: new Date().toISOString(),
      }
      setMessages(prev => [...prev, aiMsg])
    } catch (error) {
      console.error('Failed to send message:', error)
      // Add error message
      const errorMsg = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        message: "Sorry, I couldn't process your message. Please try again.",
        timestamp: new Date().toISOString(),
        error: true,
      }
      setMessages(prev => [...prev, errorMsg])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="chat-overlay">
      <div className="chat-container">
        {/* Header */}
        <div className="chat-header">
          <div className="chat-header-info">
            <div className="chat-avatar">🤖</div>
            <div>
              <h3>Sales Assistant</h3>
              <span className="chat-status">
                <span className="status-dot"></span>
                Online
              </span>
            </div>
          </div>
          <button className="chat-close" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Messages */}
        <div className="chat-messages">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`chat-message ${msg.role === 'user' ? 'message-user' : 'message-ai'} ${msg.error ? 'message-error' : ''}`}
            >
              {msg.role === 'ai' && (
                <div className="message-avatar">🤖</div>
              )}
              <div className="message-content">
                <p>{msg.message}</p>
                <span className="message-time">
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          ))}
          
          {loading && (
            <div className="chat-message message-ai">
              <div className="message-avatar">🤖</div>
              <div className="message-content">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="chat-input-form">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="chat-input"
            disabled={loading}
          />
          <button 
            type="submit" 
            className="chat-send"
            disabled={!input.trim() || loading}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="22" y1="2" x2="11" y2="13"/>
              <polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </button>
        </form>
      </div>
    </div>
  )
}

export default AIChatBox
