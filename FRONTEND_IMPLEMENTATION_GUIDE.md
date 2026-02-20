# DIWA Frontend Implementation Guide

**For Frontend Developer**

## 📋 Project Overview

You're building the frontend for **DIWA Upload Portal** - a system where researchers upload hydrological data for specific pre-configured data collection setups (sensors, locations, parameters).

### Key Concept
- Admin uploads **template.xlsx** → creates **data setups** in database
- Each setup has: location, sensor info, parameters, expected format, **contact person**
- Contact person (researcher) logs in → sees **ONLY their assigned setups**
- Researcher chooses a setup → uploads CSV data for that specific configuration
- System validates automatically (knows what to expect from setup metadata)

---

## 🎯 User Roles & Permissions

### Admin
- ✅ Upload template.xlsx to create data setups
- ✅ Manage all users (create, edit, delete)
- ✅ View/edit all data setups
- ✅ View all uploads
- ✅ Can also upload data (like researchers)

### Researcher (Contact Person)
- ✅ View ONLY their assigned data setups
- ✅ Upload CSV data for their setups
- ✅ View upload history for their setups
- ✅ See validation results
- ❌ Cannot see other users' setups
- ❌ Cannot manage users

---

## 📱 Pages to Build

### 1. Login Page (`/`)
### 2. Dashboard (`/dashboard`)
### 3. Setup Selection (`/setups` or integrated in dashboard)
### 4. Upload Page (`/upload/{setup_id}`)
### 5. Upload History (`/history`)
### 6. Setup Details (`/setups/{setup_id}`)
### 7. Admin - User Management (`/admin/users`)
### 8. Admin - Setup Management (`/admin/setups`)
### 9. Admin - Template Import (`/admin/import`)

---

## 🔐 Authentication Flow

### Login Process
```
User enters email + password
    ↓
POST /api/auth/login
    ↓
Receive JWT token + user info
    ↓
Store in localStorage:
  - token
  - user (id, email, name, role)
    ↓
Redirect to /dashboard
```

### Protected Routes
```javascript
// Before rendering any protected page
const token = localStorage.getItem('token');
if (!token) {
    window.location.href = '/';
}

// On every API call
headers: {
    'Authorization': `Bearer ${token}`
}
```

### Logout
```javascript
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/';
}
```

---

## 🌐 API Endpoints Reference

**Base URL**: `http://localhost:8000` (development)

### Authentication

#### Login
```http
POST /api/auth/login
Content-Type: application/x-www-form-urlencoded

username=researcher@oulu.fi
password=changeme123

Response:
{
  "access_token": "eyJhbGci...",
  "token_type": "bearer"
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>

Response:
{
  "id": 1,
  "email": "researcher@oulu.fi",
  "full_name": "John Researcher",
  "organization": "University of Oulu",
  "role": "researcher",
  "is_active": true,
  "created_at": "2026-02-01T10:00:00Z"
}
```

### Data Setups (Researcher)

#### List My Setups
```http
GET /api/setups/my-setups
Authorization: Bearer <token>

Response:
[
  {
    "id": 1,
    "supersite_name": "Oulanka",
    "sensor_label": "Temperature Sensor A",
    "observation_category": "Land-Atmosphere",
    "parameters_measured": ["temperature", "humidity"],
    "expected_format": "CSV",
    "temporal_resolution": "5min",
    "is_active": true,
    "upload_count": 15,
    "last_upload": "2026-02-10T14:30:00Z"
  },
  {
    "id": 2,
    "supersite_name": "Pallas",
    "sensor_label": "Water Quality Monitor",
    "observation_category": "Surface water",
    "parameters_measured": ["pH", "dissolved_oxygen", "conductivity"],
    "expected_format": "CSV",
    "temporal_resolution": "hourly",
    "is_active": true,
    "upload_count": 3,
    "last_upload": "2026-02-08T09:00:00Z"
  }
]
```

#### Get Setup Details
```http
GET /api/setups/my-setups/{setup_id}
Authorization: Bearer <token>

Response:
{
  "id": 1,
  "supersite_name": "Oulanka",
  "longitude_etrs": 323670.000,
  "latitude_etrs": 7063586.410,
  "altitude_n2000": 123.4,
  "native_crs": "EPSG:3067",
  "sensor_label": "Temperature Sensor A",
  "instrument_producer": "Vaisala",
  "instrument_model": "HMP155",
  "observation_category": "Land-Atmosphere",
  "observation_type": "Automated measurement",
  "parameters_measured": ["temperature", "humidity"],
  "parameter_units": ["degC", "percent"],
  "parameter_min": [-50.0, 0.0],
  "parameter_max": [60.0, 100.0],
  "observation_description": "5-minute interval measurements",
  "temporal_resolution": "5min",
  "start_date": "2023-06-15T00:00:00Z",
  "timezone": "Europe/Helsinki",
  "expected_format": "CSV",
  "data_encoding": "UTF-8",
  "contact_person_email": "researcher@oulu.fi",
  "contact_person_name": "John Researcher",
  "upload_count": 15,
  "last_upload": "2026-02-10T14:30:00Z"
}
```

#### Get Setup Statistics
```http
GET /api/setups/{setup_id}/statistics
Authorization: Bearer <token>

Response:
{
  "setup_id": 1,
  "total_uploads": 15,
  "total_size_mb": 48.5,
  "last_upload": "2026-02-10T14:30:00Z",
  "status_counts": {
    "valid": 12,
    "invalid": 2,
    "processing": 1
  },
  "validation_summary": {
    "total_validated": 14,
    "valid": 12,
    "invalid": 2
  }
}
```

### Data Uploads (Researcher)

#### Upload File for Setup
```http
POST /api/uploads/for-setup/{setup_id}
Authorization: Bearer <token>
Content-Type: multipart/form-data

file: <binary CSV data>
notes: "Data from February 10"

Response:
{
  "upload_id": 42,
  "setup_id": 1,
  "filename": "temperature_data.csv",
  "file_size": 524288,
  "status": "validating",
  "upload_timestamp": "2026-02-11T14:30:00Z",
  "message": "File uploaded successfully, validating..."
}
```

#### Get My Upload History
```http
GET /api/uploads/my-history
Authorization: Bearer <token>

Query parameters:
- setup_id (optional): Filter by setup
- skip: Pagination offset (default: 0)
- limit: Results per page (default: 50)

Response:
[
  {
    "id": 42,
    "setup_id": 1,
    "setup_name": "Oulanka - Temperature Sensor A",
    "user_email": "researcher@oulu.fi",
    "original_filename": "temperature_data.csv",
    "file_size": 524288,
    "file_type": ".csv",
    "status": "valid",
    "upload_timestamp": "2026-02-11T14:30:00Z",
    "validation_errors": null,
    "validation_warnings": [],
    "rows_total": 288,
    "rows_valid": 288,
    "rows_invalid": 0,
    "kafka_published": true,
    "kafka_timestamp": "2026-02-11T14:31:00Z"
  }
]
```

#### Get Upload Details
```http
GET /api/uploads/{upload_id}
Authorization: Bearer <token>

Response:
{
  "id": 42,
  "setup_id": 1,
  "setup_name": "Oulanka - Temperature Sensor A",
  "user_id": 1,
  "user_email": "researcher@oulu.fi",
  "original_filename": "temperature_data.csv",
  "file_size": 524288,
  "file_type": ".csv",
  "status": "valid",
  "upload_timestamp": "2026-02-11T14:30:00Z",
  "validation_errors": null,
  "validation_warnings": [
    {
      "row": 45,
      "column": "temperature",
      "message": "Value close to expected maximum",
      "value": 58.5
    }
  ],
  "validation_timestamp": "2026-02-11T14:30:15Z",
  "rows_total": 288,
  "rows_valid": 288,
  "rows_invalid": 0,
  "processing_timestamp": "2026-02-11T14:30:30Z",
  "kafka_published": true,
  "kafka_timestamp": "2026-02-11T14:31:00Z"
}
```

#### Delete Upload
```http
DELETE /api/uploads/{upload_id}
Authorization: Bearer <token>

Response:
{
  "message": "Upload deleted successfully"
}
```

### Admin Endpoints

#### Import Template
```http
POST /api/setups/import-template
Authorization: Bearer <admin_token>
Content-Type: multipart/form-data

file: template.xlsx
override_existing: false

Response:
{
  "total_rows": 50,
  "imported": 45,
  "updated": 0,
  "skipped": 5,
  "errors": [
    {
      "row": 10,
      "errors": ["Missing contact_person_email"]
    }
  ]
}
```

#### List All Setups
```http
GET /api/setups/?skip=0&limit=100&active_only=true
Authorization: Bearer <admin_token>

Response: (same as my-setups but includes all users' setups)
```

#### Create User
```http
POST /api/auth/register
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "email": "new.researcher@oulu.fi",
  "password": "changeme123",
  "full_name": "New Researcher",
  "organization": "University of Oulu",
  "role": "researcher"
}

Response:
{
  "id": 5,
  "email": "new.researcher@oulu.fi",
  "full_name": "New Researcher",
  "organization": "University of Oulu",
  "role": "researcher",
  "is_active": true,
  "created_at": "2026-02-11T15:00:00Z"
}
```

#### List Users
```http
GET /api/auth/users
Authorization: Bearer <admin_token>

Response:
[
  {
    "id": 1,
    "email": "admin@diwa.fi",
    "full_name": "DIWA Administrator",
    "organization": "University of Oulu",
    "role": "admin",
    "is_active": true,
    "created_at": "2026-01-01T00:00:00Z"
  }
]
```

---

## 📄 Page Specifications

### Page 1: Login (`/` or `/login`)

**Purpose**: Authenticate users

**UI Components**:
- Logo/Header: "🌊 DIWA - Digital Waters"
- Email input field
- Password input field
- "Login" button
- Error message display area
- Link to contact admin (if forgot password)

**Functionality**:
```javascript
async function handleLogin(email, password) {
    try {
        // 1. Prepare form data
        const formData = new URLSearchParams();
        formData.append('username', email);  // NOTE: API uses 'username' field
        formData.append('password', password);
        
        // 2. Call login API
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: formData
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.detail || 'Login failed');
        }
        
        const data = await response.json();
        
        // 3. Store token
        localStorage.setItem('token', data.access_token);
        
        // 4. Get user info
        const userResponse = await fetch('/api/auth/me', {
            headers: {
                'Authorization': `Bearer ${data.access_token}`
            }
        });
        
        const user = await userResponse.json();
        localStorage.setItem('user', JSON.stringify(user));
        
        // 5. Redirect based on role
        if (user.role === 'admin') {
            window.location.href = '/admin/setups';
        } else {
            window.location.href = '/dashboard';
        }
        
    } catch (error) {
        // Show error message
        showError(error.message);
    }
}
```

**Design Notes**:
- Clean, professional look
- Large input fields (easy to use on mobile)
- Clear error messages
- Loading state during authentication

---

### Page 2: Dashboard (`/dashboard`)

**Purpose**: Overview of user's data setups and recent activity

**UI Sections**:

1. **Header**:
   - User name and organization
   - Logout button
   - Admin button (if admin role)

2. **Statistics Cards** (3 cards):
   - Total Setups Assigned
   - Total Uploads This Month
   - Last Upload Date

3. **My Data Setups** (Grid/List):
   - Card for each setup showing:
     - Supersite name
     - Sensor label
     - Parameters (comma-separated)
     - Expected format
     - Upload count
     - Last upload date
     - "Upload Data" button
     - "View Details" button

4. **Recent Uploads** (Table):
   - Last 5 uploads across all setups
   - Columns: Setup, Filename, Date, Status
   - "View All" link to history page

**Data Loading**:
```javascript
async function loadDashboard() {
    const token = localStorage.getItem('token');
    
    // 1. Load setups
    const setupsResponse = await fetch('/api/setups/my-setups', {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const setups = await setupsResponse.json();
    
    // 2. Display setup cards
    displaySetupCards(setups);
    
    // 3. Load recent uploads
    const uploadsResponse = await fetch('/api/uploads/my-history?limit=5', {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const uploads = await uploadsResponse.json();
    
    displayRecentUploads(uploads);
}
```

**Setup Card Example**:
```html
<div class="setup-card">
    <div class="setup-header">
        <h3>Oulanka</h3>
        <span class="setup-category">Land-Atmosphere</span>
    </div>
    <div class="setup-sensor">
        <strong>Sensor:</strong> Temperature Sensor A
    </div>
    <div class="setup-params">
        <strong>Parameters:</strong> temperature (degC), humidity (%)
    </div>
    <div class="setup-info">
        <span>Format: CSV</span>
        <span>Resolution: 5min</span>
    </div>
    <div class="setup-stats">
        <span>📊 15 uploads</span>
        <span>📅 Last: Feb 10</span>
    </div>
    <div class="setup-actions">
        <button onclick="goToUpload(1)">📤 Upload Data</button>
        <button onclick="viewSetupDetails(1)">ℹ️ Details</button>
    </div>
</div>
```

---

### Page 3: Setup Details (`/setups/{setup_id}`)

**Purpose**: Show complete information about a data setup

**UI Sections**:

1. **Header**:
   - Back button
   - Setup name (Supersite + Sensor)
   - Status indicator (Active/Inactive)

2. **Location Info**:
   - Supersite name
   - Coordinates (ETRS-TM35FIN)
   - Altitude
   - Map (optional - show point on map)

3. **Sensor Info**:
   - Sensor label
   - Manufacturer (Producer)
   - Model
   - Category

4. **Observation Info**:
   - Parameters table:
     ```
     Parameter      | Unit   | Min   | Max
     temperature    | degC   | -50   | 60
     humidity       | %      | 0     | 100
     ```
   - Temporal resolution
   - Start date
   - Timezone
   - Expected format

5. **Upload Requirements**:
   - File format expected
   - CSV structure example
   - Column headers needed

6. **Statistics**:
   - Total uploads
   - Total data size
   - Last upload
   - Status breakdown (valid/invalid)

7. **Actions**:
   - Large "Upload Data" button
   - "View Upload History" button

**Data Loading**:
```javascript
async function loadSetupDetails(setupId) {
    const token = localStorage.getItem('token');
    
    // Load setup details
    const response = await fetch(`/api/setups/my-setups/${setupId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const setup = await response.json();
    
    // Load statistics
    const statsResponse = await fetch(`/api/setups/${setupId}/statistics`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const stats = await statsResponse.json();
    
    displaySetupDetails(setup, stats);
}
```

---

### Page 4: Upload Data (`/upload/{setup_id}`)

**Purpose**: Upload CSV file for specific setup with validation feedback

**UI Flow**:

1. **Setup Context** (Always visible at top):
   ```
   Uploading to: Oulanka - Temperature Sensor A
   Expected: CSV with columns: temperature (degC), humidity (%)
   Resolution: 5min intervals
   ```

2. **File Upload Area**:
   - Drag-and-drop zone
   - "Browse Files" button
   - File format restrictions shown
   - Selected file info (name, size)

3. **Optional Notes**:
   - Text area for upload notes/comments

4. **Upload Button**:
   - Large, prominent
   - Disabled until file selected
   - Shows loading spinner during upload

5. **Validation Results** (After upload):
   - Overall status: ✅ Valid / ❌ Invalid / ⚠️ Warnings
   - Statistics:
     - Total rows processed
     - Valid rows
     - Invalid rows
   - Error/Warning list (if any):
     ```
     ❌ Row 45: temperature value 65.2 exceeds maximum (60)
     ⚠️ Row 102: humidity value 98.5 is close to maximum
     ```
   - Actions:
     - "Upload Another File" button
     - "View Upload History" button
     - "Back to Dashboard" button

**Upload Implementation**:
```javascript
async function uploadFile(setupId, file, notes) {
    const token = localStorage.getItem('token');
    const formData = new FormData();
    formData.append('file', file);
    if (notes) {
        formData.append('notes', notes);
    }
    
    // Show loading
    showLoading('Uploading and validating...');
    
    try {
        // 1. Upload file
        const response = await fetch(`/api/uploads/for-setup/${setupId}`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: formData
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.detail || 'Upload failed');
        }
        
        const result = await response.json();
        const uploadId = result.upload_id;
        
        // 2. Poll for validation results
        await pollValidationStatus(uploadId);
        
    } catch (error) {
        showError(error.message);
    } finally {
        hideLoading();
    }
}

async function pollValidationStatus(uploadId) {
    const token = localStorage.getItem('token');
    const maxAttempts = 30; // 30 seconds max
    
    for (let i = 0; i < maxAttempts; i++) {
        await sleep(1000); // Wait 1 second
        
        const response = await fetch(`/api/uploads/${uploadId}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const upload = await response.json();
        
        // Check if validation complete
        if (upload.status === 'valid' || upload.status === 'invalid') {
            displayValidationResults(upload);
            return;
        }
        
        // Update progress message
        updateProgress(`Validating... (${upload.status})`);
    }
    
    showWarning('Validation is taking longer than expected. Check history later.');
}
```

---

### Page 5: Upload History (`/history`)

**Purpose**: View all uploads with filtering and details

**UI Components**:

1. **Filters**:
   - Setup dropdown (filter by setup)
   - Status dropdown (all, valid, invalid, processing)
   - Date range picker

2. **Upload Table**:
   Columns:
   - Setup Name
   - Filename
   - Upload Date
   - Status (with colored badge)
   - Size
   - Rows (Total/Valid/Invalid)
   - Actions (View Details, Delete)

3. **Pagination**:
   - Previous/Next buttons
   - Page numbers
   - Results per page selector

**Table Row Example**:
```html
<tr>
    <td>Oulanka - Temperature Sensor A</td>
    <td>temperature_data_20260210.csv</td>
    <td>Feb 10, 2026 14:30</td>
    <td><span class="badge-valid">✓ Valid</span></td>
    <td>512 KB</td>
    <td>288 / 288 / 0</td>
    <td>
        <button onclick="viewUploadDetails(42)">View</button>
        <button onclick="deleteUpload(42)" class="btn-danger">Delete</button>
    </td>
</tr>
```

**Data Loading**:
```javascript
async function loadUploadHistory(setupId = null, status = null, skip = 0, limit = 50) {
    const token = localStorage.getItem('token');
    let url = `/api/uploads/my-history?skip=${skip}&limit=${limit}`;
    
    if (setupId) url += `&setup_id=${setupId}`;
    if (status) url += `&status=${status}`;
    
    const response = await fetch(url, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    
    const uploads = await response.json();
    displayUploadTable(uploads);
}
```

---

### Page 6: Upload Details Modal/Page

**Purpose**: Show detailed information about a specific upload

**UI Sections**:

1. **Upload Info**:
   - Filename
   - Upload date/time
   - File size
   - Setup name (link to setup details)

2. **Status**:
   - Current status (colored badge)
   - Processing timeline:
     - Uploaded: timestamp
     - Validated: timestamp
     - Processed: timestamp
     - Published to Kafka: timestamp

3. **Validation Results**:
   - Total rows: 288
   - Valid rows: 285
   - Invalid rows: 3
   
4. **Errors** (if any):
   - Table showing:
     - Row number
     - Column
     - Error message
     - Value

5. **Warnings** (if any):
   - Similar table for warnings

6. **Actions**:
   - Download original file (if needed)
   - Delete upload
   - Re-upload corrected file

---

### Page 7: Admin - Template Import (`/admin/import`)

**Purpose**: Import template.xlsx to create/update data setups

**UI Components**:

1. **Instructions**:
   ```
   Upload template.xlsx to import data setup configurations.
   
   Each row in the template represents one data collection setup
   (sensor + location + parameters).
   
   The system will:
   - Create new data setups
   - Auto-create user accounts for contact persons
   - Link setups to contact persons
   ```

2. **Upload Area**:
   - Drag-and-drop for .xlsx file
   - "Browse Files" button
   - Only accept .xlsx, .xls files

3. **Options**:
   - Checkbox: "Override existing setups" (default: false)

4. **Import Button**:
   - Large, prominent
   - Shows loading during import

5. **Results Display** (After import):
   ```
   Import Complete!
   
   Total rows: 50
   ✅ Imported: 45 new setups
   🔄 Updated: 0 setups
   ⏭️ Skipped: 5 setups
   
   Errors (if any):
   Row 10: Missing contact_person_email
   Row 15: Invalid parameter count mismatch
   ```

**Implementation**:
```javascript
async function importTemplate(file, overrideExisting) {
    const token = localStorage.getItem('token');
    const formData = new FormData();
    formData.append('file', file);
    formData.append('override_existing', overrideExisting);
    
    showLoading('Importing template...');
    
    try {
        const response = await fetch('/api/setups/import-template', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: formData
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.detail);
        }
        
        const result = await response.json();
        displayImportResults(result);
        
    } catch (error) {
        showError(error.message);
    } finally {
        hideLoading();
    }
}
```

---

### Page 8: Admin - Setup Management (`/admin/setups`)

**Purpose**: View and manage all data setups

**UI Components**:

1. **Header**:
   - "Import Template" button
   - "Create New Setup" button (manual creation)

2. **Filters**:
   - Search by supersite/sensor
   - Filter by contact person
   - Filter by category
   - Active/Inactive toggle

3. **Setup Table**:
   Columns:
   - Supersite
   - Sensor Label
   - Category
   - Parameters
   - Contact Person
   - Uploads
   - Status
   - Actions (Edit, View, Deactivate)

4. **Pagination**

**Data Loading**:
```javascript
async function loadAllSetups(skip = 0, limit = 100, activeOnly = true) {
    const token = localStorage.getItem('token');
    
    const response = await fetch(
        `/api/setups/?skip=${skip}&limit=${limit}&active_only=${activeOnly}`,
        {
            headers: { 'Authorization': `Bearer ${token}` }
        }
    );
    
    const setups = await response.json();
    displaySetupTable(setups);
}
```

---

### Page 9: Admin - User Management (`/admin/users`)

**Purpose**: Manage user accounts

**UI Components**:

1. **Header**:
   - "Create User" button

2. **User Table**:
   Columns:
   - Email
   - Full Name
   - Organization
   - Role (Admin/Researcher)
   - Status (Active/Inactive)
   - Created Date
   - Setups Assigned
   - Actions (Edit, Delete)

3. **Create/Edit User Modal**:
   - Email (required)
   - Password (required for new, optional for edit)
   - Full Name (required)
   - Organization
   - Role dropdown
   - Active/Inactive toggle

**Implementation**: (Already exists in your codebase)

---

## 🎨 Design Guidelines

### Color Scheme
```css
/* Primary Colors */
--primary: #667eea;        /* Purple gradient start */
--primary-dark: #764ba2;   /* Purple gradient end */

/* Status Colors */
--success: #28a745;        /* Valid, active */
--warning: #ffc107;        /* Warnings, processing */
--danger: #dc3545;         /* Invalid, errors */
--info: #17a2b8;          /* Information */

/* Neutrals */
--background: #f5f7fa;
--card-bg: #ffffff;
--text-primary: #333333;
--text-secondary: #666666;
--border: #e0e0e0;
```

### Typography
```css
/* Headers */
h1: 28px, bold
h2: 24px, semi-bold
h3: 20px, semi-bold

/* Body */
body: 16px, regular
small: 14px, regular
caption: 12px, regular
```

### Spacing
```css
/* Consistent spacing */
--space-xs: 4px;
--space-sm: 8px;
--space-md: 16px;
--space-lg: 24px;
--space-xl: 32px;
```

### Components

#### Buttons
```css
.btn-primary {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 12px 24px;
    border-radius: 8px;
    border: none;
    cursor: pointer;
    transition: transform 0.2s, box-shadow 0.2s;
}

.btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
}
```

#### Cards
```css
.card {
    background: white;
    border-radius: 15px;
    padding: 24px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}
```

#### Status Badges
```css
.badge-valid {
    background: #d4edda;
    color: #155724;
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 12px;
}

.badge-invalid {
    background: #f8d7da;
    color: #721c24;
    /* ... */
}

.badge-processing {
    background: #fff3cd;
    color: #856404;
    /* ... */
}
```

---

## 📱 Responsive Design

### Breakpoints
```css
/* Mobile */
@media (max-width: 768px) {
    /* Stack cards vertically */
    /* Simplify tables */
    /* Larger touch targets */
}

/* Tablet */
@media (min-width: 769px) and (max-width: 1024px) {
    /* 2-column grid */
}

/* Desktop */
@media (min-width: 1025px) {
    /* 3-column grid */
    /* Full tables */
}
```

---

## 🔧 Tech Stack Recommendations

### Option 1: React
```bash
npx create-react-app diwa-frontend
cd diwa-frontend
npm install axios react-router-dom
```

**Pros**: Modern, component-based, large ecosystem
**Cons**: More complex setup

### Option 2: Vanilla JavaScript (Current)
**Pros**: No build step, simple, lightweight
**Cons**: More manual DOM manipulation

### Option 3: Vue.js
```bash
npm create vue@latest diwa-frontend
```

**Pros**: Easy to learn, good documentation
**Cons**: Smaller ecosystem than React

---

## 📦 Project Structure (React Example)

```
src/
├── components/
│   ├── Auth/
│   │   ├── LoginForm.jsx
│   │   └── ProtectedRoute.jsx
│   ├── Setup/
│   │   ├── SetupCard.jsx
│   │   ├── SetupDetails.jsx
│   │   └── SetupList.jsx
│   ├── Upload/
│   │   ├── FileUploader.jsx
│   │   ├── ValidationResults.jsx
│   │   └── UploadHistory.jsx
│   ├── Admin/
│   │   ├── TemplateImport.jsx
│   │   ├── SetupManagement.jsx
│   │   └── UserManagement.jsx
│   └── Common/
│       ├── Navbar.jsx
│       ├── StatusBadge.jsx
│       └── LoadingSpinner.jsx
├── services/
│   ├── api.js           # Axios instance with auth
│   ├── authService.js   # Login, logout, getUser
│   ├── setupService.js  # Setup APIs
│   └── uploadService.js # Upload APIs
├── pages/
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── SetupDetails.jsx
│   ├── Upload.jsx
│   ├── History.jsx
│   └── admin/
│       ├── TemplateImport.jsx
│       ├── SetupManagement.jsx
│       └── UserManagement.jsx
├── hooks/
│   ├── useAuth.js
│   └── useApi.js
├── utils/
│   ├── formatters.js    # Date, file size formatting
│   └── validators.js
└── App.jsx
```

---

## 🚀 Getting Started (For Your Teammate)

### Step 1: Setup Environment
```bash
# Clone repository
git clone <repo-url>
cd diwa-data-pipeline/frontend

# Install dependencies (if using React/Vue)
npm install

# Or start with vanilla JS
# Just open index.html in browser
```

### Step 2: Configure API Base URL
```javascript
// src/config.js
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';
```

### Step 3: Create API Service
```javascript
// src/services/api.js
import axios from 'axios';
import { API_BASE_URL } from '../config';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add auth token to requests
api.interceptors.request.use(config => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Handle auth errors
api.interceptors.response.use(
    response => response,
    error => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default api;
```

### Step 4: Create Auth Service
```javascript
// src/services/authService.js
import api from './api';

export const authService = {
    async login(email, password) {
        const formData = new URLSearchParams();
        formData.append('username', email);
        formData.append('password', password);
        
        const response = await api.post('/api/auth/login', formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });
        
        const token = response.data.access_token;
        localStorage.setItem('token', token);
        
        // Get user info
        const userResponse = await api.get('/api/auth/me');
        const user = userResponse.data;
        localStorage.setItem('user', JSON.stringify(user));
        
        return user;
    },
    
    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },
    
    getCurrentUser() {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    },
    
    isAuthenticated() {
        return !!localStorage.getItem('token');
    },
    
    isAdmin() {
        const user = this.getCurrentUser();
        return user?.role === 'admin';
    }
};
```

### Step 5: Start Building Pages
Start with Login page, then Dashboard, then other pages in order.

---

## 🧪 Testing Checklist

### Functionality
- [ ] Can login with valid credentials
- [ ] Can logout
- [ ] Researcher sees only their setups
- [ ] Admin sees all setups
- [ ] Can view setup details
- [ ] Can upload file for setup
- [ ] Validation results display correctly
- [ ] Can view upload history
- [ ] Can filter upload history
- [ ] Admin can import template
- [ ] Admin can manage users

### UI/UX
- [ ] Responsive on mobile
- [ ] Loading states show during API calls
- [ ] Error messages display clearly
- [ ] Success messages show
- [ ] Forms validate input
- [ ] Buttons disabled when processing
- [ ] File upload shows progress

### Edge Cases
- [ ] Handle expired token (redirect to login)
- [ ] Handle network errors
- [ ] Handle large file uploads
- [ ] Handle empty states (no setups, no uploads)
- [ ] Handle pagination correctly

---

## 📞 Support & Questions

If you have questions while implementing:

1. **API Questions**: Check API documentation above
2. **Design Questions**: Follow design guidelines section
3. **Data Flow Questions**: Refer to workflow diagrams
4. **Backend Issues**: Contact backend team (Pooya)

---

## ✅ Implementation Checklist

### Phase 1: Core Pages
- [ ] Login page with authentication
- [ ] Dashboard with setup list
- [ ] Setup details page
- [ ] Upload page with file selection

### Phase 2: Upload Features
- [ ] File upload with validation
- [ ] Validation results display
- [ ] Upload history table
- [ ] Upload details modal

### Phase 3: Admin Features
- [ ] Template import page
- [ ] Setup management table
- [ ] User management (already exists)

### Phase 4: Polish
- [ ] Error handling
- [ ] Loading states
- [ ] Responsive design
- [ ] Accessibility

---

**Good luck with implementation! 🚀**

For questions: pooya.mahmoodi@oulu.fi
