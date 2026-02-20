# DIWA Frontend - Quick Start Checklist

## 🎯 Your Mission

Build a **data upload portal** where researchers upload CSV files for pre-configured sensor setups.

---

## 📚 Read First (30 minutes)

1. ✅ Read `FRONTEND_IMPLEMENTATION_GUIDE.md` (full spec)
2. ✅ Read `BACKEND_PHASE1_COMPLETE.md` (understand data model)
3. ✅ Test backend APIs with Postman/curl

---

## 🚀 Setup (15 minutes)

### Option A: React (Recommended)
```bash
npx create-react-app diwa-frontend
cd diwa-frontend
npm install axios react-router-dom
npm start
```

### Option B: Vue
```bash
npm create vue@latest diwa-frontend
cd diwa-frontend
npm install
npm run dev
```

### Option C: Vanilla JS (Simple)
```bash
mkdir diwa-frontend
cd diwa-frontend
# Create index.html, app.js, style.css
# Open index.html in browser
```

---

## 🏗️ Build Order (Recommended Sequence)

### Week 1: Core Authentication & Data Display

#### Day 1-2: Authentication ✅
- [ ] **Login Page** (`/login`)
  - Email + password form
  - POST to `/api/auth/login`
  - Store token in localStorage
  - Redirect to dashboard

**Test**: Can you login with `admin@diwa.fi` / `admin123`?

#### Day 3-4: Dashboard ✅
- [ ] **Dashboard** (`/dashboard`)
  - GET `/api/setups/my-setups` → display setup cards
  - GET `/api/uploads/my-history?limit=5` → recent uploads
  - Click setup → go to details

**Test**: Do you see the list of setups assigned to the logged-in user?

#### Day 5: Setup Details ✅
- [ ] **Setup Details Page** (`/setups/{id}`)
  - GET `/api/setups/my-setups/{id}` → show all info
  - Display parameters, location, sensor info
  - "Upload Data" button

**Test**: Can you see complete setup information?

---

### Week 2: Upload Functionality

#### Day 1-2: File Upload UI ✅
- [ ] **Upload Page** (`/upload/{setup_id}`)
  - Show setup context (what's expected)
  - Drag-and-drop area
  - File selection
  - Optional notes field

**Test**: Can you select a CSV file?

#### Day 3-4: Upload Processing ✅
- [ ] **Upload Implementation**
  - POST file to `/api/uploads/for-setup/{setup_id}`
  - Show loading spinner
  - Poll for validation status (GET `/api/uploads/{upload_id}`)
  - Display validation results

**Test**: Upload a CSV and see validation results

#### Day 5: Upload History ✅
- [ ] **History Page** (`/history`)
  - GET `/api/uploads/my-history` → table view
  - Filters (setup, status, date)
  - Pagination
  - View details / delete actions

**Test**: Can you see all your past uploads?

---

### Week 3: Admin Features

#### Day 1-2: Template Import ✅
- [ ] **Template Import** (`/admin/import`)
  - Upload .xlsx file
  - POST to `/api/setups/import-template`
  - Show import results (success/errors)

**Test**: Can admin upload template.xlsx?

#### Day 3-4: Setup Management ✅
- [ ] **Setup Management** (`/admin/setups`)
  - GET `/api/setups/` → all setups
  - Table with filters
  - Edit/delete actions

**Test**: Can admin see and manage all setups?

#### Day 5: User Management ✅
- [ ] **User Management** (`/admin/users`)
  - GET `/api/auth/users`
  - Create/edit/delete users
  - (Similar to existing admin.html)

**Test**: Can admin create new researcher accounts?

---

### Week 4: Polish & Testing

- [ ] Error handling (network errors, 401, 404, etc.)
- [ ] Loading states everywhere
- [ ] Responsive design (mobile, tablet, desktop)
- [ ] Empty states (no setups, no uploads)
- [ ] Form validation
- [ ] Success/error messages (toasts/alerts)
- [ ] Accessibility (keyboard navigation, screen readers)

---

## 🎨 Design Quick Reference

### Color Palette
```
Primary: #667eea (purple)
Success: #28a745 (green)
Warning: #ffc107 (yellow)
Danger: #dc3545 (red)
Background: #f5f7fa
```

### Status Badges
```
✅ Valid    → Green badge
❌ Invalid  → Red badge
⏳ Processing → Yellow badge
```

### Key Components Needed

1. **SetupCard** - Shows setup summary (supersite, sensor, params)
2. **UploadForm** - File upload with drag-and-drop
3. **ValidationResults** - Display errors/warnings table
4. **UploadTable** - History table with filters
5. **StatusBadge** - Colored status indicator
6. **Navbar** - User info + logout

---

## 🧪 Test Each Feature As You Build

### Test Data Available:

**Admin Account:**
```
Email: admin@diwa.fi
Password: admin123
```

**After template import, researcher accounts will exist**

### Test Workflow:

1. **Login as admin**
2. **Import template** (`/admin/import`)
3. **Create test researcher** or use auto-created account
4. **Login as researcher**
5. **See assigned setups**
6. **Upload CSV**
7. **Check validation results**
8. **View history**

---

## 📋 API Endpoints Quick Reference

### Must-Have Endpoints

```javascript
// Authentication
POST   /api/auth/login              // Login
GET    /api/auth/me                 // Get current user

// Setups (Researcher)
GET    /api/setups/my-setups        // My setups
GET    /api/setups/my-setups/{id}   // Setup details

// Uploads (Researcher)
POST   /api/uploads/for-setup/{id}  // Upload file
GET    /api/uploads/my-history      // Upload history
GET    /api/uploads/{id}            // Upload details
DELETE /api/uploads/{id}            // Delete upload

// Admin
POST   /api/setups/import-template  // Import template.xlsx
GET    /api/setups/                 // All setups
GET    /api/auth/users              // All users
POST   /api/auth/register           // Create user
```

**Full API docs**: See `FRONTEND_IMPLEMENTATION_GUIDE.md`

---

## 🐛 Common Issues & Solutions

### Issue: CORS errors
**Solution**: Backend must enable CORS for your frontend URL
```python
# Backend should have:
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### Issue: 401 Unauthorized
**Solution**: Check token is being sent
```javascript
headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`
}
```

### Issue: Can't upload files
**Solution**: Use FormData, not JSON
```javascript
const formData = new FormData();
formData.append('file', file);
// Don't set Content-Type header - browser sets it automatically
```

### Issue: Token expired
**Solution**: Implement token refresh or redirect to login
```javascript
if (error.response?.status === 401) {
    localStorage.clear();
    window.location.href = '/login';
}
```

---

## 📞 Need Help?

### Questions About:
- **API behavior**: Check `FRONTEND_IMPLEMENTATION_GUIDE.md` - API section
- **Data model**: Check `BACKEND_PHASE1_COMPLETE.md`
- **Design**: Check `FRONTEND_IMPLEMENTATION_GUIDE.md` - Design Guidelines
- **Backend issues**: Contact Pooya

### Useful Tools:
- **Postman**: Test APIs before implementing
- **React DevTools**: Debug React components
- **Redux DevTools**: If using Redux
- **Browser DevTools**: Network tab for API calls

---

## ✅ Definition of Done (Each Page)

Before marking a page "complete":

- [ ] Loads data from correct API endpoint
- [ ] Shows loading spinner while fetching
- [ ] Displays error if API fails
- [ ] Handles empty state (no data)
- [ ] Works on mobile (responsive)
- [ ] Forms validate input
- [ ] Success/error messages show
- [ ] Navigation works (back buttons, links)
- [ ] Token expiry redirects to login

---

## 🎯 Minimum Viable Product (MVP)

**Must have for v1.0:**

1. ✅ Login
2. ✅ Dashboard (setup list)
3. ✅ Setup details
4. ✅ Upload file
5. ✅ View validation results
6. ✅ Upload history
7. ✅ Admin: Import template
8. ✅ Admin: User management

**Nice to have (v1.1+):**

- 📊 Statistics charts
- 🗺️ Map view of supersites
- 📧 Email notifications
- 📥 Download uploaded files
- 🔍 Advanced search/filters
- 📱 Mobile app

---

## 🚀 Start Here

### Step 1: Setup Project
```bash
npx create-react-app diwa-frontend
cd diwa-frontend
npm install axios react-router-dom
```

### Step 2: Create API Service
Create `src/services/api.js`:
```javascript
import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000',
});

api.interceptors.request.use(config => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;
```

### Step 3: Create Login Page
Create `src/pages/Login.jsx`:
```javascript
import { useState } from 'react';
import api from '../services/api';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    
    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const formData = new URLSearchParams();
            formData.append('username', email);
            formData.append('password', password);
            
            const response = await api.post('/api/auth/login', formData, {
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
            });
            
            localStorage.setItem('token', response.data.access_token);
            window.location.href = '/dashboard';
        } catch (error) {
            alert('Login failed: ' + error.response?.data?.detail);
        }
    };
    
    return (
        <form onSubmit={handleLogin}>
            <input 
                type="email" 
                value={email} 
                onChange={e => setEmail(e.target.value)}
                placeholder="Email"
            />
            <input 
                type="password" 
                value={password} 
                onChange={e => setPassword(e.target.value)}
                placeholder="Password"
            />
            <button type="submit">Login</button>
        </form>
    );
}

export default Login;
```

### Step 4: Test Login
```bash
npm start
# Open http://localhost:3000
# Try login with admin@diwa.fi / admin123
```

**If this works, continue with Dashboard!**

---

## 📈 Progress Tracking

Copy this to your project README:

```markdown
## Implementation Progress

### Week 1: Core
- [x] Project setup
- [x] Login page
- [ ] Dashboard
- [ ] Setup details
- [ ] Protected routes

### Week 2: Upload
- [ ] Upload page UI
- [ ] File upload
- [ ] Validation display
- [ ] Upload history

### Week 3: Admin
- [ ] Template import
- [ ] Setup management
- [ ] User management

### Week 4: Polish
- [ ] Error handling
- [ ] Loading states
- [ ] Responsive design
- [ ] Testing
```

---

## 🎉 You're Ready!

1. Read the full implementation guide
2. Choose your tech stack
3. Follow the build order
4. Test as you go
5. Ask questions when stuck

**Good luck! 🚀**
