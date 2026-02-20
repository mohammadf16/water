# 👋 Welcome Frontend Developer!

You're building the frontend for **DIWA Upload Portal** - a data upload system for Finnish hydrological research.

---

## 📚 Documentation Package

You have **4 comprehensive documents** to guide you:

### 1. 📖 FRONTEND_IMPLEMENTATION_GUIDE.md (MAIN DOCUMENT)
**Read this first!**
- Complete project overview
- API endpoints reference
- Page-by-page specifications
- Authentication flow
- Design guidelines
- Code examples

### 2. 🚀 FRONTEND_QUICK_START.md
**Your daily companion**
- Build order (week by week)
- Quick checklists
- Common issues & solutions
- Test workflow
- Progress tracking

### 3. 🎨 FRONTEND_WIREFRAMES.md
**Visual guide**
- Page layouts (ASCII art)
- Component structure
- Responsive design notes
- UI/UX principles

### 4. 🧪 API_TESTING_GUIDE.md
**Before you code**
- curl command examples
- Postman collection
- Test all endpoints
- Expected responses

---

## ⚡ Quick Start (5 minutes)

### Step 1: Test Backend APIs
```bash
# Login
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=admin@diwa.fi&password=admin123"

# Save token and test
curl http://localhost:8000/api/auth/me \
  -H "Authorization: Bearer <your-token>"
```

### Step 2: Setup Project
```bash
# React (recommended)
npx create-react-app diwa-frontend
cd diwa-frontend
npm install axios react-router-dom
npm start
```

### Step 3: Create First Page (Login)
```javascript
// src/pages/Login.jsx
import { useState } from 'react';
import axios from 'axios';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    
    const handleLogin = async (e) => {
        e.preventDefault();
        const formData = new URLSearchParams();
        formData.append('username', email);
        formData.append('password', password);
        
        const response = await axios.post(
            'http://localhost:8000/api/auth/login',
            formData,
            { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
        );
        
        localStorage.setItem('token', response.data.access_token);
        window.location.href = '/dashboard';
    };
    
    return (
        <form onSubmit={handleLogin}>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} />
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
            <button type="submit">Login</button>
        </form>
    );
}

export default Login;
```

**If login works, you're ready to continue!**

---

## 🎯 What You're Building

### User Flow:

```
┌─────────────────────────────────────────────────┐
│ 1. LOGIN                                        │
│    Email + Password → Get JWT token            │
└────────────────┬────────────────────────────────┘
                 ↓
┌─────────────────────────────────────────────────┐
│ 2. DASHBOARD                                    │
│    Show user's assigned data setups            │
│    (Researcher sees only THEIR setups)         │
└────────────────┬────────────────────────────────┘
                 ↓
┌─────────────────────────────────────────────────┐
│ 3. SELECT SETUP                                 │
│    User clicks on a setup (e.g., Oulanka)      │
│    View details: location, sensor, parameters  │
└────────────────┬────────────────────────────────┘
                 ↓
┌─────────────────────────────────────────────────┐
│ 4. UPLOAD CSV                                   │
│    Upload file for that specific setup         │
│    System validates automatically              │
└────────────────┬────────────────────────────────┘
                 ↓
┌─────────────────────────────────────────────────┐
│ 5. VIEW RESULTS                                 │
│    ✅ Valid: Data accepted                     │
│    ❌ Invalid: Show errors, allow re-upload    │
└─────────────────────────────────────────────────┘
```

---

## 📋 9 Pages to Build

### Week 1: Core (3 pages)
1. **Login** - Authentication
2. **Dashboard** - List of setups
3. **Setup Details** - Complete setup info

### Week 2: Upload (3 pages)
4. **Upload Page** - File upload with validation
5. **Upload History** - Table of past uploads
6. **Upload Details** - Validation results

### Week 3: Admin (3 pages)
7. **Template Import** - Upload template.xlsx
8. **Setup Management** - Admin view of all setups
9. **User Management** - Create/edit users

---

## 🎨 Design Quick Ref

### Colors
- Primary: `#667eea` (purple)
- Success: `#28a745` (green)
- Danger: `#dc3545` (red)
- Warning: `#ffc107` (yellow)

### Status Badges
- ✅ Valid → Green
- ❌ Invalid → Red
- ⏳ Processing → Yellow

---

## 🔑 Key APIs

```javascript
// Auth
POST   /api/auth/login          // Login
GET    /api/auth/me             // Current user

// Setups
GET    /api/setups/my-setups    // My setups
GET    /api/setups/my-setups/1  // Setup details

// Uploads
POST   /api/uploads/for-setup/1 // Upload file
GET    /api/uploads/my-history  // History
GET    /api/uploads/42          // Upload details
DELETE /api/uploads/42          // Delete

// Admin
POST   /api/setups/import-template
GET    /api/setups/
GET    /api/auth/users
POST   /api/auth/register
```

---

## ✅ Before You Start

1. ☐ Read FRONTEND_IMPLEMENTATION_GUIDE.md
2. ☐ Test backend APIs with curl (API_TESTING_GUIDE.md)
3. ☐ Look at page wireframes (FRONTEND_WIREFRAMES.md)
4. ☐ Setup project (React/Vue/Vanilla JS)
5. ☐ Create API service wrapper

---

## 🐛 Common Issues

### CORS Error?
Backend needs to enable CORS for your URL:
```python
# Backend should have:
allow_origins=["http://localhost:3000"]
```

### 401 Unauthorized?
Token not being sent or expired:
```javascript
headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`
}
```

### Can't upload files?
Use FormData, not JSON:
```javascript
const formData = new FormData();
formData.append('file', file);
// Don't set Content-Type header!
```

---

## 📞 Need Help?

### Questions About:
- **API behavior**: Check API_TESTING_GUIDE.md
- **Page layout**: Check FRONTEND_WIREFRAMES.md
- **Implementation details**: Check FRONTEND_IMPLEMENTATION_GUIDE.md
- **Backend issues**: Contact Pooya (pooya.mahmoodi@oulu.fi)

### Useful Tools:
- **Postman**: Test APIs
- **React DevTools**: Debug components
- **Browser DevTools**: Network tab

---

## 🎯 Definition of Done

Each page is complete when:
- ✅ Loads data from API
- ✅ Shows loading spinner
- ✅ Handles errors gracefully
- ✅ Works on mobile
- ✅ Forms validate input
- ✅ Shows success/error messages

---

## 📈 Track Your Progress

```markdown
## Week 1
- [ ] Project setup
- [ ] Login page
- [ ] Dashboard
- [ ] Setup details

## Week 2
- [ ] Upload page
- [ ] File validation
- [ ] Upload history

## Week 3
- [ ] Template import (admin)
- [ ] Setup management (admin)
- [ ] Polish & testing
```

---

## 🚀 You're Ready!

1. **Read** the implementation guide
2. **Test** the APIs
3. **Start** with Login page
4. **Build** incrementally
5. **Ask** questions when stuck

**Good luck! You got this! 💪**

---

## 📁 File Organization

Recommended structure:
```
diwa-frontend/
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   ├── Setup/
│   │   ├── Upload/
│   │   └── Common/
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── SetupDetails.jsx
│   │   └── Upload.jsx
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   └── setupService.js
│   └── App.jsx
```

---

**Contact**: pooya.mahmoodi@oulu.fi  
**Project**: DIWA Digital Twin - Data Upload Portal  
**Backend**: http://localhost:8000  
**Docs**: FastAPI auto-docs at http://localhost:8000/docs
