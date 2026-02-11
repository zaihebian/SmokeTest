# Smoke Test Engine - Project Summary

## Overview

**Smoke Test Engine** is an MVP (Minimum Viable Product) platform designed to help entrepreneurs and businesses quickly validate their ideas by creating professional landing pages and measuring real user interest. The platform enables users to test market demand before investing significant time and resources into building a full product.

### Core Value Proposition

- **One-Click Landing Page Generation**: Automatically create professional landing pages from business descriptions
- **Real-Time Interest Tracking**: Measure actual market interest through comprehensive analytics
- **Lead Qualification**: Use AI-powered chat to qualify leads automatically
- **Data-Driven Validation**: Make informed decisions based on conversion metrics

---

## Architecture

### Tech Stack

- **Frontend**: React 18 + Vite + React Router DOM
- **Backend**: Python FastAPI
- **Styling**: Custom CSS with CSS Variables
- **Deployment**: Docker + Docker Compose
- **Data Storage**: In-memory storage (MVP version)

### Project Structure

```
smoke-test-engine/
├── backend/              # FastAPI backend service
│   ├── main.py          # API endpoints and business logic
│   ├── requirements.txt # Python dependencies
│   └── Dockerfile       # Backend container configuration
├── frontend/            # React frontend application
│   ├── src/
│   │   ├── api/         # API service layer
│   │   ├── components/  # Reusable React components
│   │   ├── pages/       # Page components (Landing, Dashboard, Create)
│   │   └── styles/      # CSS styling files
│   ├── package.json     # Frontend dependencies
│   └── Dockerfile       # Frontend container configuration
├── docker-compose.yml   # Multi-container orchestration
└── README.md            # Project documentation
```

---

## Detailed Features

### 1. Landing Page Generation

**Description**: Automatically generate professional landing pages from business descriptions without any design or coding skills required.

**Key Capabilities**:
- **AI-Powered Content Generation**: 
  - Automatically generates compelling headlines from business descriptions
  - Creates value proposition text based on target customer and value promise
  - Uses rule-based algorithms (MVP) with plans for LLM integration

- **Professional Design**:
  - Modern, responsive layout with gradient backgrounds
  - Animated background effects with floating glow elements
  - Mobile-first responsive design
  - Clean, conversion-optimized UI

- **Page Structure**:
  - **Hero Section**: Main headline, value proposition, and email capture form
  - **Trust Indicators**: Quick setup, no technical skills, 24/7 support badges
  - **Features Preview**: Key benefits highlighted with checkmarks
  - **Social Proof**: Trust signals and company logos section
  - **Footer**: Professional page completion

- **Unique URL Generation**: Each project gets a unique URL (`/landing/{projectId}`) for easy sharing

**Technical Implementation**:
- Headline generation using keyword extraction from business description
- Value text combination of target customer and value promise
- CSS animations and transitions for engaging user experience
- Form validation and submission handling

---

### 2. Event Tracking System

**Description**: Comprehensive tracking of user interactions to measure engagement and interest levels.

**Tracked Events**:

1. **Page Visits** (`visit`):
   - Automatic tracking when landing page loads
   - Unique visitor identification using localStorage
   - Timestamp recording for analytics

2. **CTA Clicks** (`click`):
   - Tracks clicks on primary call-to-action buttons
   - Measures engagement with key conversion elements
   - Records visitor ID for attribution

3. **Form Submissions** (`submit`):
   - Tracks email form submissions
   - Automatically linked with lead capture
   - Conversion funnel tracking

**Technical Features**:
- Visitor ID persistence using browser localStorage
- Event deduplication and validation
- Real-time event recording via REST API
- Event metadata storage (project_id, visitor_id, event_type, timestamp)

**API Endpoints**:
- `POST /api/events` - Record user events
- Events stored in-memory (MVP) with plans for database persistence

---

### 3. Lead Capture System

**Description**: Collect and manage potential customer email addresses for follow-up and validation.

**Features**:
- **Email Collection Form**:
  - Prominent placement in hero section
  - Email validation
  - Success state with confirmation message
  - Loading states during submission

- **Lead Management**:
  - Automatic lead storage with metadata
  - Visitor ID association for tracking
  - Timestamp recording
  - Project-based lead organization

- **Data Structure**:
  - Email address
  - Associated project ID
  - Visitor ID for behavior tracking
  - Capture timestamp
  - Unique lead ID

**API Endpoints**:
- `POST /api/leads` - Capture new lead
- `GET /api/leads/{project_id}` - Retrieve all leads for a project

**User Experience**:
- Immediate feedback on successful submission
- Clear messaging about waitlist status
- Privacy-conscious messaging ("no spam, unsubscribe anytime")

---

### 4. AI Chat System

**Description**: Automated conversational interface for qualifying leads and answering questions.

**Core Functionality**:

- **Conversational Flow**:
  - Welcome message on chat open
  - Context-aware responses based on project information
  - Multi-turn conversation support
  - Chat history persistence

- **Lead Qualification**:
  - Pre-defined qualifying questions:
    - "What's your biggest challenge with this right now?"
    - "How are you currently solving this problem?"
    - "What would success look like for you?"
    - "When are you looking to make a decision?"
    - "What's your budget range for a solution like this?"
  - Progressive questioning based on conversation depth
  - Intent recognition for common queries (pricing, how it works, interest)

- **Smart Response Generation**:
  - Context-aware replies using project business description
  - Intent detection for pricing, features, and general inquiries
  - Conversation state management
  - Personalized responses based on visitor interaction history

**UI Features**:
- Floating chat button on landing page
- Modal chat interface with smooth animations
- Message bubbles with timestamps
- Typing indicators during AI response generation
- Online status indicator
- Chat history loading on reopen

**Technical Implementation**:
- Rule-based response system (MVP)
- Visitor-specific conversation tracking
- Chat session management
- Message history storage

**API Endpoints**:
- `POST /api/chat` - Send message and receive AI response
- `GET /api/chat/{project_id}/{visitor_id}` - Retrieve chat history

**Future Enhancement**: Integration with real LLM APIs (OpenAI, Anthropic) for more natural conversations

---

### 5. Conversion Analytics & Reporting

**Description**: Comprehensive analytics dashboard to measure landing page performance and conversion metrics.

**Metrics Tracked**:

1. **Page Visits**: Total number of unique page visits
2. **CTA Clicks**: Number of clicks on call-to-action buttons
3. **Form Submissions**: Total email form submissions
4. **Leads Captured**: Total number of email addresses collected
5. **Conversion Rate**: Percentage of visits that resulted in submissions
6. **Chat Sessions**: Number of unique visitors who engaged with chat

**Dashboard Features**:

- **Overview Tab**:
  - **Statistics Cards**: Visual display of all key metrics
    - Page visits with eye icon
    - CTA clicks with click icon
    - Leads captured with user icon
    - Conversion rate (highlighted) with chart icon
    - Chat sessions with message icon
  
  - **Conversion Funnel Visualization**:
    - Visual representation of visitor journey
    - Shows drop-off at each stage
    - Width-based visualization of conversion percentages
    - Color-coded funnel steps
  
  - **Project Details**:
    - Creation date
    - Target customer information
    - Value promise
    - Business description
  
  - **Quick Actions**:
    - Copy landing page link to clipboard
    - Refresh data manually
    - Navigate to landing page

- **Leads Tab**:
  - **Leads Table**: 
    - Email addresses
    - Visitor IDs
    - Capture timestamps
    - Sortable columns
  
  - **Empty State**: Helpful messaging when no leads collected yet

**Visual Design**:
- Modern card-based layout
- Color-coded metric cards
- Interactive tab navigation
- Responsive grid layouts
- Loading states and error handling

**API Endpoints**:
- `GET /api/report/{project_id}` - Get conversion report with all metrics

**Calculation Logic**:
- Conversion rate = (Submissions / Visits) × 100
- Unique chat sessions = Count of distinct visitor IDs with chat messages
- Real-time metric updates

---

### 6. Project Management

**Description**: Create, manage, and organize multiple smoke test projects.

**Project Creation**:

- **Input Form** with three required fields:
  1. **Business Description**: 
     - Textarea for detailed business description
     - Placeholder examples and hints
     - Used to generate landing page content
  
  2. **Target Customer**: 
     - Text input for ideal customer definition
     - Helps personalize landing page messaging
     - Examples provided
  
  3. **Value Promise**: 
     - Textarea for main customer benefit
     - Should be clear and measurable
     - Used in value proposition generation

- **Form Validation**:
  - Real-time validation
  - Required field indicators
  - Submit button disabled until all fields filled
  - Error message display

- **Project Generation**:
  - Automatic project ID generation (8-character UUID)
  - Landing page URL creation
  - Headline and value text generation
  - Timestamp recording

**Project Listing**:

- **Home Page Display**:
  - Grid layout of all projects
  - Project cards showing:
    - Project ID badge
    - Creation date
    - Generated headline
    - Value proposition text
    - Quick action buttons (View Page, Dashboard)
  
  - Empty state with call-to-action when no projects exist
  - Loading states during data fetch

**Project Details**:
- Unique project ID
- Creation timestamp
- Generated content (headline, value text)
- Landing page URL
- Associated events, leads, and chats

**API Endpoints**:
- `POST /api/projects` - Create new project
- `GET /api/projects` - List all projects
- `GET /api/projects/{project_id}` - Get project details

---

### 7. User Interface & Experience

**Design System**:

- **Color Palette**:
  - Dark theme with modern gradients
  - Primary accent color (#6366f1 - indigo)
  - Glow effects for interactive elements
  - CSS variables for consistent theming

- **Typography**:
  - Responsive font sizing using `clamp()`
  - Google Fonts integration
  - Clear hierarchy with heading sizes
  - Readable body text

- **Components**:
  - Reusable button styles (primary, secondary, ghost)
  - Form inputs with focus states
  - Card components for content organization
  - Loading spinners and states
  - Error message displays

**Page Structure**:

1. **Landing Page** (`/landing/:projectId`):
   - Clean, conversion-focused design
   - No navigation elements (pure test page)
   - Hero section with email capture
   - Trust indicators and social proof
   - Chat integration

2. **Home Page** (`/`):
   - Hero section with value proposition
   - Feature highlights
   - Project listing grid
   - Call-to-action for new projects

3. **Create Project Page** (`/create`):
   - Step-by-step form
   - Helpful tips and examples
   - Validation feedback
   - Navigation breadcrumbs

4. **Dashboard Page** (`/dashboard/:projectId`):
   - Project header with metadata
   - Statistics overview
   - Tabbed interface (Overview/Leads)
   - Quick actions panel
   - Conversion funnel visualization

**Responsive Design**:
- Mobile-first approach
- Breakpoints for tablet and desktop
- Flexible grid layouts
- Touch-friendly interactive elements
- Optimized for various screen sizes

**Animations & Interactions**:
- Smooth page transitions
- Loading state animations
- Hover effects on interactive elements
- Form focus states
- Success state animations
- Background glow effects

---

### 8. API Architecture

**RESTful API Design**:

- **Base URL**: `http://localhost:8000` (configurable)
- **CORS**: Enabled for cross-origin requests
- **Response Format**: JSON
- **Error Handling**: HTTP status codes with error messages

**Endpoints Overview**:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API health check |
| POST | `/api/projects` | Create new project |
| GET | `/api/projects` | List all projects |
| GET | `/api/projects/{id}` | Get project details |
| POST | `/api/events` | Track user event |
| POST | `/api/leads` | Capture email lead |
| GET | `/api/leads/{project_id}` | Get project leads |
| POST | `/api/chat` | Send chat message |
| GET | `/api/chat/{project_id}/{visitor_id}` | Get chat history |
| GET | `/api/report/{project_id}` | Get conversion report |
| GET | `/api/debug/db` | Debug database state |

**Data Models**:

- **Project**: id, business_description, target_customer, value_promise, headline, value_text, page_url, created_at
- **Event**: id, project_id, visitor_id, event_type, timestamp
- **Lead**: id, project_id, email, visitor_id, created_at
- **Chat**: id, project_id, visitor_id, message, role, timestamp
- **Report**: visits, clicks, submissions, leads, conversion_rate, chat_sessions

**API Service Layer** (Frontend):
- Centralized API client (`src/api/index.js`)
- Error handling
- Request/response transformation
- Visitor ID management

---

### 9. Deployment & Infrastructure

**Docker Configuration**:

- **Multi-Container Setup**:
  - Backend container (FastAPI)
  - Frontend container (Vite dev server)
  - Shared network for inter-service communication

- **Backend Container**:
  - Python 3.10+ base image
  - FastAPI application
  - Port 8000 exposed
  - Health check configuration
  - Auto-restart on failure

- **Frontend Container**:
  - Node.js base image
  - Vite development server
  - Port 3000 exposed
  - Environment variable for API URL
  - Dependency on backend health

**Docker Compose Features**:
- Service orchestration
- Network isolation
- Health checks
- Environment variable management
- Volume mounting (if needed)

**Development Setup**:
- Hot reload for both frontend and backend
- Environment variable configuration
- Local development optimization

**Production Considerations** (Future):
- PostgreSQL database
- Redis for caching
- Nginx reverse proxy
- SSL/TLS certificates
- CDN for static assets
- Container orchestration (Kubernetes)

---

## Current Limitations (MVP Version)

The following features are **NOT** included in the MVP:

- ❌ **Multiple Landing Page Templates**: Only one template available
- ❌ **Real LLM Integration**: Uses rule-based responses (planned for Phase 2)
- ❌ **Database Persistence**: Uses in-memory storage (data lost on restart)
- ❌ **User Authentication**: No login/signup system
- ❌ **Multi-Tenant Support**: Single-user system
- ❌ **A/B Testing**: No variant testing capability
- ❌ **Real-Time Analytics**: Metrics require manual refresh
- ❌ **Email Notifications**: No automated email sending
- ❌ **Custom Domains**: Only default URLs available
- ❌ **Export Functionality**: No data export features

---

## Future Roadmap

### Phase 2: Enhanced Content & AI
- Real LLM integration (OpenAI/Anthropic)
- PostgreSQL database for persistence
- Image upload and storage (AWS S3/Cloudinary)
- Rich text editor for custom content
- Enhanced AI content generation

### Phase 3: Templates & Testing
- Multiple landing page templates
- A/B testing framework
- Template customization options
- Visual page builder (optional)

### Phase 4: User Management
- User authentication system
- Multi-tenant support
- Team collaboration features
- User roles and permissions

### Phase 5: Advanced Features
- Stripe integration for payments
- CRM synchronization (HubSpot, Salesforce)
- Email marketing integration
- Custom domain support
- Advanced analytics and reporting
- Automated report generation
- Webhook support

---

## Usage Flow

1. **Create Project**: User enters business description, target customer, and value promise
2. **Landing Page Generated**: System automatically creates a professional landing page
3. **Share URL**: User shares the landing page URL with potential customers
4. **Track Interactions**: System tracks visits, clicks, and form submissions
5. **Qualify Leads**: AI chat engages visitors and qualifies leads
6. **Analyze Results**: User views conversion metrics and lead data in dashboard
7. **Make Decision**: User decides whether to proceed based on validation data

---

## Key Differentiators

### vs. Unbounce
- ✅ **One-Click Generation**: No manual design work required
- ✅ **AI-Powered**: Automatic content generation
- ✅ **Lower Barrier**: No design skills needed
- ✅ **AI Chat**: Built-in lead qualification

### vs. Traditional Landing Page Builders
- ✅ **Faster Setup**: Minutes vs. hours
- ✅ **No Design Skills**: AI handles content creation
- ✅ **Integrated Analytics**: Built-in tracking and reporting
- ✅ **Lead Qualification**: Automated chat system

---

## Technical Highlights

- **Modern React Patterns**: Hooks, functional components, context API
- **RESTful API Design**: Clean, predictable endpoints
- **Responsive CSS**: Mobile-first, flexible layouts
- **Performance Optimized**: Lazy loading, code splitting ready
- **Developer Experience**: Hot reload, clear error messages, debugging tools
- **Scalable Architecture**: Ready for database integration and scaling

---

## Getting Started

### Quick Start with Docker

```bash
# Clone repository
git clone <repository-url>
cd smoke-test-engine

# Start all services
docker-compose up --build

# Access application
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000
# API Docs: http://localhost:8000/docs
```

### Manual Setup

**Backend**:
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

**Frontend**:
```bash
cd frontend
npm install
npm run dev
```

---

## Conclusion

Smoke Test Engine MVP provides a comprehensive solution for rapid business idea validation. With its one-click landing page generation, comprehensive tracking, AI-powered lead qualification, and detailed analytics, it enables entrepreneurs to make data-driven decisions about their business ideas before investing significant resources.

The platform is designed with scalability in mind, with clear paths for enhancement through database integration, real AI capabilities, and advanced features in future phases.

---

**Version**: 1.0.0 (MVP)  
**Last Updated**: February 2026  
**License**: MIT
