# WellNest AI - Quick Tech Stack Reference

## 🎯 Core Technologies

| Category | Technology | Version | Purpose |
|----------|-----------|---------|---------|
| **Frontend Language** | JavaScript (React) | 19.0.0 | UI Development |
| **Backend Language** | Python (FastAPI) | 3.x | API Development |
| **Database** | MongoDB | Latest | Data Storage |
| **Styling** | Tailwind CSS | 3.4.17 | UI Styling |
| **Icons** | Lucide React | 0.507.0 | Icon Library |

---

## 💻 Frontend Stack

### Core
- React 19.0.0
- React Router DOM 7.5.1
- Axios 1.8.4

### UI Framework
- Tailwind CSS 3.4.17
- Shadcn UI Components
- Radix UI Primitives

### Forms & Validation
- React Hook Form 7.56.2
- Zod 3.24.4

### Development
- Yarn 1.22.22
- CRACO 7.1.0
- ESLint 9.23.0

---

## 🔧 Backend Stack

### Core
- FastAPI 0.110.1
- Uvicorn 0.25.0
- Motor 3.3.1 (Async MongoDB)

### Data & Validation
- Pydantic 2.6.4
- Pandas 2.2.0
- NumPy 1.26.0

### Security (Planned)
- PyJWT 2.10.1
- Passlib 1.7.4
- Bcrypt 4.1.3

### Testing
- Pytest 8.0.0
- Black 24.1.1
- MyPy 1.8.0

---

## 📦 Key Dependencies

### Frontend (30+ packages)
```
react, react-dom, react-router-dom
tailwindcss, postcss, autoprefixer
axios, zod, date-fns
lucide-react, sonner
@radix-ui/* (20+ components)
```

### Backend (26+ packages)
```
fastapi, uvicorn, motor
pydantic, pandas, numpy
pytest, black, flake8
python-dotenv, requests
```

---

## 🎨 UI Components (Shadcn)

| Component | Usage |
|-----------|-------|
| Button | Primary actions |
| Card | Content containers |
| Input/Textarea | Form inputs |
| Select/Checkbox | Form controls |
| Dialog/Sheet | Modals |
| Badge/Alert | Status indicators |
| Progress | Loading states |
| Toast | Notifications |
| Tabs/Accordion | Navigation |

---

## 🔌 API Structure

### Current Endpoints
```
GET  /api/              # Health check
POST /api/status        # Create status
GET  /api/status        # Get all status
```

### Planned Phase 2 Endpoints
```
POST /api/auth/register     # User registration
POST /api/auth/login        # User login
GET  /api/user/profile      # Get profile
PUT  /api/user/profile      # Update profile
GET  /api/diet-plans        # Get diet plans
GET  /api/exercise-plans    # Get exercises
POST /api/health/checkin    # Log health data
POST /api/chat/message      # Chatbot interaction
```

---

## 🛠️ Development Commands

### Frontend
```bash
# Install dependencies
yarn install

# Start development server
yarn start

# Build for production
yarn build

# Run tests
yarn test

# Lint code
yarn eslint src/
```

### Backend
```bash
# Install dependencies
pip install -r requirements.txt

# Run server
uvicorn server:app --reload

# Format code
black server.py

# Check types
mypy server.py

# Run tests
pytest
```

---

## 📁 Project Structure

```
/app
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Landing.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── DietPlans.jsx
│   │   │   ├── ExercisePlans.jsx
│   │   │   ├── Chatbot.jsx
│   │   │   └── Profile.jsx
│   │   ├── components/
│   │   │   ├── Navigation.jsx
│   │   │   └── ui/
│   │   ├── hooks/
│   │   │   └── use-toast.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.css
│   │   └── mock.js
│   └── package.json
├── backend/
│   ├── server.py
│   ├── requirements.txt
│   └── .env
└── docs/
    ├── REMAININGS 2.docx
    └── TECH_STACK.md
```

---

## 🚀 Deployment Configuration

### Environment Variables
```bash
# Frontend (.env)
REACT_APP_BACKEND_URL=<backend_url>

# Backend (.env)
MONGO_URL=<mongodb_connection_string>
DB_NAME=wellnest_db
CORS_ORIGINS=*
```

### Ports
- Frontend: 3000
- Backend: 8001
- MongoDB: 27017

---

## 🔐 Security Features

### Current (Phase 1)
- ✅ CORS Protection
- ✅ Environment Variables
- ✅ Input Validation (Pydantic)

### Planned (Phase 2)
- ⏳ JWT Authentication
- ⏳ Password Hashing
- ⏳ Rate Limiting
- ⏳ HTTPS/SSL
- ⏳ Data Encryption

---

## 📱 Features Implemented

### Phase 1 (Current) ✅
- ✅ Landing Page
- ✅ User Registration (Multi-step)
- ✅ Dashboard with Health Stats
- ✅ Personalized Diet Plans
- ✅ Adaptive Exercise Plans
- ✅ AI Chatbot Interface
- ✅ User Profile Page
- ✅ Navigation System
- ✅ Mock Data Integration
- ✅ Senior-Friendly UI

### Phase 2 (Planned) ⏳
- ⏳ Backend API Integration
- ⏳ Real Database Operations
- ⏳ AI Recommendation Engine
- ⏳ Anomaly Detection
- ⏳ Caregiver Dashboard
- ⏳ Real-time Notifications
- ⏳ Wearable Integration
- ⏳ Voice Navigation
- ⏳ Offline PWA Support

---

## 🎓 Learning Resources

### React
- Official Docs: https://react.dev
- React Router: https://reactrouter.com

### FastAPI
- Official Docs: https://fastapi.tiangolo.com
- Tutorial: https://fastapi.tiangolo.com/tutorial/

### Tailwind CSS
- Official Docs: https://tailwindcss.com
- Components: https://ui.shadcn.com

### MongoDB
- Official Docs: https://docs.mongodb.com
- Motor (Async): https://motor.readthedocs.io

---

**Version**: Phase 1 Complete  
**Last Updated**: January 2025  
**Status**: ✅ Ready for Demo
