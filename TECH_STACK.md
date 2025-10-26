# WellNest AI - Complete Technology Stack

## 📋 Table of Contents
1. [Programming Languages](#programming-languages)
2. [Frontend Technologies](#frontend-technologies)
3. [Backend Technologies](#backend-technologies)
4. [Database](#database)
5. [Frameworks & Libraries](#frameworks--libraries)
6. [UI Components & Design](#ui-components--design)
7. [APIs & Integration](#apis--integration)
8. [Authentication & Authorization](#authentication--authorization)
9. [Development Tools](#development-tools)
10. [Testing & Debugging](#testing--debugging)
11. [Deployment & Hosting](#deployment--hosting)
12. [Security & Optimization](#security--optimization)
13. [Project Management & Design](#project-management--design)

---

## 1. Programming Languages

### Frontend
- **JavaScript (ES6+)** - Primary frontend language
- **JSX** - React syntax extension
- **CSS3** - Styling
- **HTML5** - Markup

### Backend
- **Python 3.x** - Primary backend language
- **SQL** - Database queries (via MongoDB driver)

---

## 2. Frontend Technologies

### Core Framework
- **React 19.0.0** - JavaScript library for building user interfaces
- **React DOM 19.0.0** - React rendering for web

### Routing
- **React Router DOM 7.5.1** - Client-side routing and navigation

### State Management
- **React Hooks** (useState, useEffect, useRef, useMemo)
- **LocalStorage** - Browser-based data persistence for Phase 1

### HTTP Client
- **Axios 1.8.4** - Promise-based HTTP client for API requests

### Build Tools
- **Create React App (CRA) 5.0.1** - React application setup
- **CRACO 7.1.0** - Create React App Configuration Override
- **Yarn 1.22.22** - Package manager

---

## 3. Backend Technologies

### Core Framework
- **FastAPI 0.110.1** - Modern Python web framework
- **Uvicorn 0.25.0** - ASGI server for running FastAPI

### Async Support
- **Motor 3.3.1** - Async MongoDB driver for Python
- **AsyncIO** - Python's async/await support

### Middleware
- **CORS Middleware (Starlette)** - Cross-Origin Resource Sharing handling

### Data Validation
- **Pydantic 2.6.4** - Data validation using Python type hints
- **Email Validator 2.2.0** - Email validation

---

## 4. Database

### Primary Database
- **MongoDB** - NoSQL document database
  - **PyMongo 4.5.0** - MongoDB Python driver
  - **Motor 3.3.1** - Async MongoDB driver

### Planned for Phase 2
- **InfluxDB / TimescaleDB** - Time-series database for health metrics
- **PostgreSQL** - Relational database for structured data

---

## 5. Frameworks & Libraries

### Frontend Frameworks

#### UI Framework
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
- **PostCSS 8.4.49** - CSS transformation tool
- **Autoprefixer 10.4.20** - Automatic CSS vendor prefixing

#### Component Libraries
- **Radix UI** - Headless UI components
  - Accordion, Alert Dialog, Avatar, Checkbox
  - Dialog, Dropdown Menu, Label, Select
  - Progress, Separator, Slider, Switch
  - Tabs, Toast, Tooltip, and more
- **Shadcn UI** - Pre-built accessible components
- **Lucide React 0.507.0** - Icon library (1000+ icons)

#### Animation & Effects
- **Tailwind CSS Animate 1.0.7** - Animation utilities
- **Class Variance Authority 0.7.1** - Component variants
- **CLSX 2.1.1** - Conditional className utility

#### Form Management
- **React Hook Form 7.56.2** - Form validation and handling
- **Hookform Resolvers 5.0.1** - Validation schema resolvers
- **Zod 3.24.4** - TypeScript-first schema validation

#### Date & Time
- **Date-fns 4.1.0** - Modern date utility library
- **React Day Picker 8.10.1** - Date picker component

#### Other UI Libraries
- **Sonner 2.0.3** - Toast notifications
- **Vaul 1.1.2** - Drawer component
- **Embla Carousel React 8.6.0** - Carousel/slider
- **Input OTP 1.4.2** - OTP input component
- **CMDK 1.1.1** - Command menu component
- **React Resizable Panels 3.0.1** - Resizable panel layouts

### Backend Frameworks

#### Web Framework
- **FastAPI** - High-performance async web framework

#### Data Processing
- **Pandas 2.2.0** - Data analysis library
- **NumPy 1.26.0** - Numerical computing library

#### Utilities
- **Python-dotenv 1.0.1** - Environment variable management
- **Requests 2.31.0** - HTTP library
- **Python-multipart 0.0.9** - File upload handling
- **Typer 0.9.0** - CLI application building

---

## 6. UI Components & Design

### Component System
- **Shadcn UI Components** - 40+ pre-built accessible components
  - Button, Card, Input, Label, Textarea
  - Badge, Alert, Progress, Separator
  - Dialog, Sheet, Popover, Tooltip
  - Select, Checkbox, Radio Group, Switch
  - Table, Tabs, Accordion, Collapsible

### Design System
- **Tailwind CSS** - Utility-first styling
- **CSS Variables** - Theme customization
- **Responsive Design** - Mobile-first approach
- **Dark Mode Support** - Next Themes 0.4.6

### Icons
- **Lucide React** - Consistent icon set
  - Heart, Activity, Apple, User
  - MessageCircle, Calendar, TrendingUp
  - Shield, Info, AlertCircle, CheckCircle

### Typography
- **System Fonts** - Optimized for readability
- **Large Font Sizes** - Senior-friendly (18px+ body)

### Color Palette
- **Soft Blues** - Primary color scheme
- **Greens** - Health and wellness
- **Purples** - AI and technology
- **High Contrast** - Accessibility compliant

---

## 7. APIs & Integration

### Current APIs (Phase 1)
- **Mock Data APIs** - Frontend-only mock responses

### Planned APIs (Phase 2)
- **RESTful APIs** - Backend endpoints
- **AI/ML APIs** - Recommendation engine
  - OpenAI GPT (via Emergent LLM Key)
  - Anthropic Claude (via Emergent LLM Key)
  - Google Gemini (via Emergent LLM Key)

### External Integrations (Future)
- **Wearable Device APIs** - Fitbit, Apple Health, Google Fit
- **Notification Services** - Twilio (SMS), SendGrid (Email)
- **Cloud Storage** - AWS S3, Google Cloud Storage

---

## 8. Authentication & Authorization

### Current (Phase 1)
- **LocalStorage** - Client-side data storage
- **No authentication** - Frontend-only prototype

### Planned (Phase 2)
- **JWT 2.10.1** - JSON Web Tokens
- **Python-Jose 3.3.0** - JWT implementation
- **Passlib 1.7.4** - Password hashing
- **Bcrypt 4.1.3** - Password encryption
- **OAuth 2.0** - Social login (requests-oauthlib 2.0.0)
- **Cryptography 42.0.8** - Encryption utilities

---

## 9. Development Tools

### Package Managers
- **Yarn 1.22.22** - Frontend package manager
- **pip** - Python package installer

### Code Formatting & Linting

#### Frontend
- **ESLint 9.23.0** - JavaScript linter
- **ESLint Plugins**:
  - eslint-plugin-import 2.31.0
  - eslint-plugin-jsx-a11y 6.10.2
  - eslint-plugin-react 7.37.4

#### Backend
- **Black 24.1.1** - Python code formatter
- **isort 5.13.2** - Import sorting
- **Flake8 7.0.0** - Style guide enforcement
- **MyPy 1.8.0** - Static type checker

### Version Control
- **Git** - Source control
- **GitHub** - Code repository hosting

### Environment Management
- **dotenv** - Environment variables
- **Supervisor** - Process management

---

## 10. Testing & Debugging

### Testing Frameworks
- **Pytest 8.0.0** - Python testing framework
- **React Scripts Test** - Frontend testing (included in CRA)

### Browser DevTools
- **Chrome DevTools** - Frontend debugging
- **React DevTools** - React component inspection

### Logging
- **Python Logging** - Backend logging
- **Console Logs** - Frontend debugging

### Planned Testing Tools (Phase 2)
- **Playwright** - E2E testing
- **Jest** - JavaScript unit testing
- **React Testing Library** - Component testing

---

## 11. Deployment & Hosting

### Current Environment
- **Docker** - Containerization
- **Supervisor** - Process management
- **Emergent Platform** - Hosting environment

### Server Configuration
- **Frontend**: Port 3000 (Hot reload enabled)
- **Backend**: Port 8001 (Hot reload enabled)
- **MongoDB**: Local instance

### Build Tools
- **Webpack** (via CRA) - Module bundler
- **Babel** - JavaScript transpiler

### Planned Deployment (Phase 2)
- **Kubernetes** - Container orchestration
- **Nginx** - Reverse proxy
- **PM2** - Process manager
- **GitHub Actions** - CI/CD pipeline

---

## 12. Security & Optimization

### Security Measures

#### Current
- **CORS Protection** - Cross-origin request handling
- **Environment Variables** - Sensitive data protection
- **Input Validation** - Pydantic models

#### Planned (Phase 2)
- **JWT Authentication** - Secure token-based auth
- **Password Hashing** - Bcrypt encryption
- **HTTPS/SSL** - Encrypted connections
- **Rate Limiting** - API protection
- **Data Encryption** - Cryptography library

### Performance Optimization

#### Frontend
- **Code Splitting** - React lazy loading
- **Tree Shaking** - Unused code elimination
- **Minification** - Production builds
- **Image Optimization** - Lazy loading

#### Backend
- **Async Operations** - Non-blocking I/O
- **Connection Pooling** - Database optimization
- **Caching** - Response caching (planned)

---

## 13. Project Management & Design

### Design Tools (Conceptual)
- **Figma** - UI/UX design (for reference)
- **Excalidraw** - Architecture diagrams
- **Lucidchart** - Flowcharts and diagrams

### Documentation
- **Markdown** - Documentation format
- **JSDoc** - JavaScript documentation
- **Python Docstrings** - Python documentation

### Project Structure
```
/app
├── frontend/
│   ├── src/
│   │   ├── pages/        # Page components
│   │   ├── components/   # Reusable components
│   │   ├── hooks/        # Custom React hooks
│   │   └── mock.js       # Mock data
│   ├── public/           # Static assets
│   └── package.json      # Dependencies
├── backend/
│   ├── server.py         # FastAPI application
│   ├── requirements.txt  # Python dependencies
│   └── .env             # Environment variables
└── docs/
    └── REMAININGS 2.docx # Project documentation
```

### Design Principles
- **Senior-Friendly UI** - Large fonts, simple navigation
- **Accessibility** - WCAG 2.1 AA compliant
- **Responsive Design** - Mobile, tablet, desktop
- **Component-Based** - Modular architecture
- **Progressive Enhancement** - Core functionality first

### AI & Machine Learning (Planned Phase 2)
- **Recommendation Engine** - Collaborative filtering
- **Anomaly Detection** - LSTM-Autoencoder + Isolation Forest
- **NLP** - Sentiment analysis for chatbot
- **Rule-Based Classification** - Health profiling

---

## 📊 Summary Statistics

- **Frontend Dependencies**: 30+ packages
- **Backend Dependencies**: 26+ packages
- **UI Components**: 40+ Shadcn components
- **Pages Created**: 7 complete pages
- **Icons**: 1000+ Lucide icons available
- **Supported Browsers**: Chrome, Firefox, Safari, Edge
- **Python Version**: 3.x
- **Node Version**: Compatible with modern LTS versions

---

## 🔮 Phase 2 Additions (Planned)

### Backend Integration
- Complete REST API implementation
- Real-time WebSocket connections
- Database schema design
- Data migration tools

### AI/ML Features
- Recommendation engine deployment
- Anomaly detection system
- NLP chatbot improvements
- Wearable device integration

### Advanced Features
- Caregiver dashboard
- Real-time notifications
- Data analytics and reporting
- Multi-language support
- Voice navigation
- Offline PWA capabilities

---

**Last Updated**: January 2025  
**Phase**: Phase 1 (Frontend Complete)  
**Status**: ✅ Production Ready for Frontend Demo
