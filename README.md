# 🚀 Smoke Test Engine - MVP

Quickly validate business ideas by creating landing pages and measuring real user interest.

## Features (MVP v1.0)

- ✅ **Single Landing Page Template** - Auto-generated from business description
- ✅ **Event Tracking** - Track visits, clicks, and form submissions
- ✅ **Simple AI Chat** - Qualify leads with automated conversations
- ✅ **Conversion Analytics** - Calculate and display conversion rates

## Tech Stack

- **Frontend**: React 18 + Vite + React Router
- **Backend**: Python FastAPI
- **Styling**: Custom CSS with CSS Variables
- **Deployment**: Docker + Docker Compose

## Quick Start

### Option 1: Docker (Recommended)

```bash
# Clone and navigate to project
cd smoke-test-engine

# Start all services
docker-compose up --build

# Access the app
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000
# API Docs: http://localhost:8000/docs
```

### Option 2: Manual Setup

**Backend:**
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## Project Structure

```
smoke-test-engine/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── requirements.txt     # Python dependencies
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── api/             # API service layer
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Page components
│   │   └── styles/          # CSS files
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/projects` | Create new project |
| GET | `/api/projects/{id}` | Get project details |
| GET | `/api/projects` | List all projects |
| POST | `/api/events` | Track user event |
| POST | `/api/leads` | Capture email lead |
| POST | `/api/chat` | Send chat message |
| GET | `/api/report/{id}` | Get conversion report |

## Usage Flow

1. **Create Project** - Enter business description, target customer, and value promise
2. **View Dashboard** - See your generated landing page and analytics
3. **Share Landing Page** - Send the URL to potential customers
4. **Collect Data** - Track visits, clicks, email submissions, and chat conversations
5. **Analyze Results** - View conversion rates and lead quality

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_API_URL` | `http://localhost:8000` | Backend API URL |

## MVP Limitations

This is an MVP version. The following features are NOT included:

- ❌ Multiple landing page templates
- ❌ Real LLM integration (uses rule-based responses)
- ❌ Database persistence (uses in-memory storage)
- ❌ User authentication
- ❌ Multi-tenant support
- ❌ A/B testing
- ❌ Real-time analytics

## Future Roadmap

1. **Phase 2**: PostgreSQL database, real LLM chat
2. **Phase 3**: Multiple templates, A/B testing
3. **Phase 4**: User auth, multi-tenant
4. **Phase 5**: Stripe integration, CRM sync

## License

MIT

---

Built with ❤️ for validating startup ideas faster.
