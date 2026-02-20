# DIWA Frontend - Page Wireframes

Visual guide for implementing each page.

---

## 🎨 Page 1: Login

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│                     🌊 DIWA                            │
│                 Digital Waters                          │
│              Data Upload Portal                         │
│                                                         │
│         ┌─────────────────────────────────┐           │
│         │  Email                          │           │
│         │  ┌─────────────────────────┐   │           │
│         │  │ researcher@oulu.fi      │   │           │
│         │  └─────────────────────────┘   │           │
│         │                                 │           │
│         │  Password                       │           │
│         │  ┌─────────────────────────┐   │           │
│         │  │ ••••••••••              │   │           │
│         │  └─────────────────────────┘   │           │
│         │                                 │           │
│         │  ┌─────────────────────────┐   │           │
│         │  │      LOGIN              │   │           │
│         │  └─────────────────────────┘   │           │
│         │                                 │           │
│         │  Forgot password? Contact admin │           │
│         └─────────────────────────────────┘           │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

**Key Elements:**
- Centered login form
- Large input fields
- Prominent login button
- Error message area (below button)

---

## 🎨 Page 2: Dashboard (Researcher View)

```
┌─────────────────────────────────────────────────────────────────┐
│ 🌊 DIWA         [John Researcher] [Logout]                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Welcome back, John! 👋                                        │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │
│  │ My Setups    │  │ This Month   │  │ Last Upload  │        │
│  │     3        │  │   12 files   │  │  Feb 10      │        │
│  └──────────────┘  └──────────────┘  └──────────────┘        │
│                                                                 │
│  My Data Setups                                                │
│  ┌─────────────────────────────────────────────────┐          │
│  │  📍 Oulanka                [Land-Atmosphere]    │          │
│  │  Temperature Sensor A                           │          │
│  │  Parameters: temperature (degC), humidity (%)   │          │
│  │  Format: CSV | Resolution: 5min                 │          │
│  │  📊 15 uploads | 📅 Last: Feb 10               │          │
│  │  [📤 Upload Data]  [ℹ️ View Details]           │          │
│  └─────────────────────────────────────────────────┘          │
│                                                                 │
│  ┌─────────────────────────────────────────────────┐          │
│  │  📍 Pallas                [Surface water]       │          │
│  │  Water Quality Monitor                          │          │
│  │  Parameters: pH, DO, conductivity               │          │
│  │  Format: CSV | Resolution: hourly               │          │
│  │  📊 3 uploads | 📅 Last: Feb 8                 │          │
│  │  [📤 Upload Data]  [ℹ️ View Details]           │          │
│  └─────────────────────────────────────────────────┘          │
│                                                                 │
│  Recent Activity                           [View All History]  │
│  ┌─────────────────────────────────────────────────┐          │
│  │ Setup          │ File        │ Date   │ Status  │          │
│  │ Oulanka Temp   │ data.csv    │ Feb 10 │ ✅ Valid│          │
│  │ Pallas Water   │ feb08.csv   │ Feb 8  │ ✅ Valid│          │
│  │ Oulanka Temp   │ jan30.csv   │ Jan 30 │ ❌ Error│          │
│  └─────────────────────────────────────────────────┘          │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Key Sections:**
1. Top navbar: Logo, user name, logout
2. Statistics cards (3 cards)
3. Setup cards (grid/list)
4. Recent uploads table

---

## 🎨 Page 3: Setup Details

```
┌─────────────────────────────────────────────────────────────────┐
│ ← Back to Dashboard                          [📤 Upload Data]   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  📍 Oulanka Supersite - Temperature Sensor A                   │
│  [Active]                                                       │
│                                                                 │
│  ┌─── Location Information ────────────────────────┐          │
│  │ Supersite: Oulanka                              │          │
│  │ Coordinates: 323670.00 E, 7063586.41 N          │          │
│  │ Altitude: 123.4 m (N2000)                       │          │
│  │ CRS: EPSG:3067 (ETRS-TM35FIN)                  │          │
│  └─────────────────────────────────────────────────┘          │
│                                                                 │
│  ┌─── Sensor Information ──────────────────────────┐          │
│  │ Label: Temperature Sensor A                     │          │
│  │ Manufacturer: Vaisala                           │          │
│  │ Model: HMP155                                   │          │
│  │ Category: Land-Atmosphere                       │          │
│  └─────────────────────────────────────────────────┘          │
│                                                                 │
│  ┌─── Parameters Measured ─────────────────────────┐          │
│  │ Parameter    │ Unit  │ Min  │ Max  │ Desc      │          │
│  │ temperature  │ degC  │ -50  │ 60   │ Air temp  │          │
│  │ humidity     │ %     │ 0    │ 100  │ Rel humid │          │
│  └─────────────────────────────────────────────────┘          │
│                                                                 │
│  ┌─── Upload Requirements ─────────────────────────┐          │
│  │ Format: CSV (UTF-8 encoding)                    │          │
│  │ Resolution: 5-minute intervals                  │          │
│  │ Timezone: Europe/Helsinki                       │          │
│  │                                                  │          │
│  │ Expected CSV structure:                         │          │
│  │ ┌──────────────────────────────────┐           │          │
│  │ │ timestamp,temperature,humidity   │           │          │
│  │ │ 2026-02-10 00:00:00,8.5,65.2    │           │          │
│  │ │ 2026-02-10 00:05:00,8.3,66.1    │           │          │
│  │ └──────────────────────────────────┘           │          │
│  └─────────────────────────────────────────────────┘          │
│                                                                 │
│  ┌─── Statistics ──────────────────────────────────┐          │
│  │ Total Uploads: 15                               │          │
│  │ Total Size: 48.5 MB                             │          │
│  │ Last Upload: Feb 10, 2026 14:30                 │          │
│  │ Valid: 12 | Invalid: 2 | Processing: 1         │          │
│  └─────────────────────────────────────────────────┘          │
│                                                                 │
│  [📤 Upload Data]  [📊 View Upload History]                   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Key Sections:**
1. Header with back button and upload button
2. Location info card
3. Sensor info card
4. Parameters table
5. Upload requirements (with CSV example)
6. Statistics card
7. Action buttons

---

## 🎨 Page 4: Upload Data

```
┌─────────────────────────────────────────────────────────────────┐
│ ← Back to Setup Details                                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Upload Data for:                                               │
│  📍 Oulanka - Temperature Sensor A                             │
│                                                                 │
│  ┌─── Expected Format ────────────────────────────┐           │
│  │ File: CSV (UTF-8)                              │           │
│  │ Columns: temperature (degC), humidity (%)      │           │
│  │ Resolution: 5-minute intervals                 │           │
│  └────────────────────────────────────────────────┘           │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │                                                         │  │
│  │              📁 Drag & Drop CSV File Here              │  │
│  │                        or                               │  │
│  │                  [Browse Files]                         │  │
│  │                                                         │  │
│  │     Accepted: .csv (max 100 MB)                        │  │
│  │                                                         │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                 │
│  Selected File: temperature_data_20260210.csv (512 KB)         │
│                                                                 │
│  Notes (optional):                                              │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │ Data collected on February 10, 2026                     │  │
│  │                                                         │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                 │
│                    [📤 Upload & Validate]                      │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

After upload, show validation results:

┌─────────────────────────────────────────────────────────────────┐
│  ✅ Validation Complete!                                        │
│                                                                 │
│  ┌─── Validation Results ─────────────────────────────────┐   │
│  │ Status: ✅ Valid                                       │   │
│  │ Total Rows: 288                                        │   │
│  │ Valid Rows: 288                                        │   │
│  │ Invalid Rows: 0                                        │   │
│  │ Warnings: 2                                            │   │
│  └────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ⚠️ Warnings (2):                                               │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │ Row 45: temperature value 58.5°C close to max (60°C)   │  │
│  │ Row 102: humidity value 98.5% close to max (100%)      │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                 │
│  Your data has been accepted and will be processed.            │
│                                                                 │
│  [Upload Another File]  [View Upload History]  [Dashboard]     │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

If validation fails:

┌─────────────────────────────────────────────────────────────────┐
│  ❌ Validation Failed                                           │
│                                                                 │
│  ┌─── Validation Results ─────────────────────────────────┐   │
│  │ Status: ❌ Invalid                                     │   │
│  │ Total Rows: 288                                        │   │
│  │ Valid Rows: 285                                        │   │
│  │ Invalid Rows: 3                                        │   │
│  └────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ❌ Errors (3):                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │ Row 23: temperature value 65.2 exceeds max (60°C)      │  │
│  │ Row 89: Missing humidity value                         │  │
│  │ Row 145: Invalid timestamp format                      │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                 │
│  Please fix the errors and upload again.                        │
│                                                                 │
│  [Upload Corrected File]  [View Upload History]                │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Key Components:**
1. Setup context (what's expected)
2. Drag-and-drop upload zone
3. Selected file display
4. Notes field
5. Upload button
6. Validation results (success or error)
7. Error/warning list (if any)

---

## 🎨 Page 5: Upload History

```
┌─────────────────────────────────────────────────────────────────┐
│ 🌊 DIWA         Upload History              [John] [Logout]     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  My Upload History                                              │
│                                                                 │
│  Filters:                                                       │
│  ┌─Setup────────┐ ┌─Status────┐ ┌─Date Range──────────────┐  │
│  │ All Setups ▼│ │ All ▼     │ │ Last 30 days ▼          │  │
│  └──────────────┘ └───────────┘ └─────────────────────────┘  │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │Setup      │Filename    │Date  │Status│Size │Rows│Actions││ │
│  ├───────────────────────────────────────────────────────────┤ │
│  │Oulanka    │data.csv    │Feb 10│✅Valid│512KB│288 │[View] ││ │
│  │Temp       │            │14:30 │      │     │    │[Del]  ││ │
│  ├───────────────────────────────────────────────────────────┤ │
│  │Pallas     │feb08.csv   │Feb 8 │✅Valid│256KB│144 │[View] ││ │
│  │Water      │            │09:00 │      │     │    │[Del]  ││ │
│  ├───────────────────────────────────────────────────────────┤ │
│  │Oulanka    │jan30.csv   │Jan 30│❌Inv  │512KB│288 │[View] ││ │
│  │Temp       │            │11:20 │      │     │3err│[Del]  ││ │
│  ├───────────────────────────────────────────────────────────┤ │
│  │Pallas     │jan28.csv   │Jan 28│⏳Proc │384KB│216 │[View] ││ │
│  │Water      │            │16:45 │      │     │    │       ││ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ← Previous  [1] 2 3 4 5  Next →      Showing 1-10 of 47      │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Key Components:**
1. Filter dropdowns (setup, status, date)
2. Table with columns:
   - Setup name
   - Filename
   - Upload date/time
   - Status (colored badge)
   - File size
   - Row counts
   - Actions (View, Delete)
3. Pagination controls

---

## 🎨 Page 6: Upload Details (Modal or Page)

```
┌─────────────────────────────────────────────────────────────────┐
│ Upload Details                                          [Close] │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─── Upload Information ──────────────────────────────────┐   │
│  │ File: temperature_data_20260210.csv                     │   │
│  │ Setup: Oulanka - Temperature Sensor A                   │   │
│  │ Uploaded: Feb 10, 2026 14:30:15                         │   │
│  │ Size: 512 KB                                            │   │
│  │ Uploaded by: researcher@oulu.fi                         │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ┌─── Processing Timeline ─────────────────────────────────┐   │
│  │ ✓ Uploaded      Feb 10, 14:30:15                       │   │
│  │ ✓ Validated     Feb 10, 14:30:30                       │   │
│  │ ✓ Processed     Feb 10, 14:31:00                       │   │
│  │ ✓ Published     Feb 10, 14:31:15                       │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ┌─── Validation Results ──────────────────────────────────┐   │
│  │ Status: ✅ Valid                                        │   │
│  │ Total Rows: 288                                         │   │
│  │ Valid Rows: 288                                         │   │
│  │ Invalid Rows: 0                                         │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ⚠️ Warnings (2):                                               │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │Row│Column      │Value │Expected│Message               │  │
│  ├──────────────────────────────────────────────────────────┤  │
│  │45 │temperature │58.5  │<60     │Close to max          │  │
│  │102│humidity    │98.5  │<100    │Close to max          │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                 │
│  [Re-upload Corrected File]  [Delete Upload]                   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Key Sections:**
1. Upload info card
2. Processing timeline (with timestamps)
3. Validation summary
4. Errors table (if invalid)
5. Warnings table (if any)
6. Action buttons

---

## 🎨 Page 7: Admin - Template Import

```
┌─────────────────────────────────────────────────────────────────┐
│ 🌊 DIWA - Admin                        [Administrator] [Logout] │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  [Data Setups] [Template Import] [User Management]             │
│                                                                 │
│  Import Data Setup Template                                     │
│                                                                 │
│  ┌─── Instructions ────────────────────────────────────────┐   │
│  │ Upload template.xlsx to import data setup               │   │
│  │ configurations.                                          │   │
│  │                                                          │   │
│  │ The template should contain:                            │   │
│  │ • One row per data collection setup                     │   │
│  │ • 35 columns with metadata (location, sensor, params)   │   │
│  │ • Contact person email for each setup                   │   │
│  │                                                          │   │
│  │ The system will:                                        │   │
│  │ ✓ Create new data setups                               │   │
│  │ ✓ Auto-create user accounts for contact persons        │   │
│  │ ✓ Link setups to contact persons                       │   │
│  │ ✓ Validate all required fields                         │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │                                                         │  │
│  │         📁 Drag & Drop template.xlsx Here              │  │
│  │                      or                                 │  │
│  │               [Browse Files]                            │  │
│  │                                                         │  │
│  │     Accepted: .xlsx, .xls (max 10 MB)                  │  │
│  │                                                         │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                 │
│  Selected: template.xlsx (248 KB)                              │
│                                                                 │
│  Options:                                                       │
│  ☐ Override existing setups (update if already exist)          │
│                                                                 │
│                    [Import Template]                            │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

After import:

┌─────────────────────────────────────────────────────────────────┐
│  ✅ Import Complete!                                            │
│                                                                 │
│  ┌─── Import Results ──────────────────────────────────────┐   │
│  │ Total Rows: 50                                          │   │
│  │ ✅ Imported: 45 new setups                             │   │
│  │ 🔄 Updated: 0 setups                                   │   │
│  │ ⏭️ Skipped: 5 setups                                   │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ❌ Errors (5):                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │ Row 10: Missing contact_person_email                    │  │
│  │ Row 15: Parameter count mismatch (3 params, 2 units)    │  │
│  │ Row 23: Invalid coordinate format                       │  │
│  │ Row 31: Missing required field: sensor_label            │  │
│  │ Row 42: Duplicate setup (Oulanka - Temp Sensor)         │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                 │
│  [Import Another Template]  [View All Setups]                  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Key Components:**
1. Admin navigation tabs
2. Instructions card
3. File upload zone
4. Options (override checkbox)
5. Import button
6. Results display (statistics + errors)

---

## 🎨 Page 8: Admin - Setup Management

```
┌─────────────────────────────────────────────────────────────────┐
│ 🌊 DIWA - Admin                        [Administrator] [Logout] │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  [Data Setups] [Template Import] [User Management]             │
│                                                                 │
│  Data Setup Management                                          │
│                                                                 │
│  [Import Template]  [Create New Setup]                          │
│                                                                 │
│  Filters:                                                       │
│  ┌─Search───────────┐ ┌─Contact──────┐ ┌─Status──┐           │
│  │ Oulanka...      │ │ All users ▼ │ │ Active ▼│           │
│  └─────────────────┘ └──────────────┘ └─────────┘           │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │Supersite│Sensor    │Category  │Params│Contact│Upl│Actions││ │
│  ├───────────────────────────────────────────────────────────┤ │
│  │Oulanka  │Temp A    │Land-Atm  │2     │john@..│15 │[Edit] ││ │
│  │         │          │          │      │       │   │[View] ││ │
│  │         │          │          │      │       │   │[Del]  ││ │
│  ├───────────────────────────────────────────────────────────┤ │
│  │Pallas   │Water QM  │Surface   │3     │maria@ │3  │[Edit] ││ │
│  │         │          │water     │      │       │   │[View] ││ │
│  │         │          │          │      │       │   │[Del]  ││ │
│  ├───────────────────────────────────────────────────────────┤ │
│  │Varrio   │Snow      │Land-Atm  │4     │peter@ │8  │[Edit] ││ │
│  │         │Monitor   │          │      │       │   │[View] ││ │
│  │         │          │          │      │       │   │[Del]  ││ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ← Previous  [1] 2 3  Next →          Showing 1-20 of 45      │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Key Components:**
1. Admin tabs
2. Action buttons (Import, Create)
3. Filter controls
4. Table with setup info
5. Actions (Edit, View, Delete)
6. Pagination

---

## 🎨 Page 9: Admin - User Management

(You already have this implemented, but here's the wireframe)

```
┌─────────────────────────────────────────────────────────────────┐
│ 🌊 DIWA - Admin                        [Administrator] [Logout] │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  [Data Setups] [Template Import] [User Management]             │
│                                                                 │
│  User Management                                                │
│                                                                 │
│  [Create New User]                                              │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │Email          │Name        │Org    │Role  │Status│Actions ││ │
│  ├───────────────────────────────────────────────────────────┤ │
│  │admin@diwa.fi  │Admin       │UOulu  │Admin │Active│[Edit]  ││ │
│  │               │            │       │      │      │        ││ │
│  ├───────────────────────────────────────────────────────────┤ │
│  │john@oulu.fi   │John R      │UOulu  │Res   │Active│[Edit]  ││ │
│  │               │            │       │      │      │[Delete]││ │
│  ├───────────────────────────────────────────────────────────┤ │
│  │maria@syke.fi  │Maria K     │SYKE   │Res   │Inact │[Edit]  ││ │
│  │               │            │       │      │      │[Delete]││ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📱 Responsive Design Notes

### Mobile (< 768px)

**Dashboard:**
- Stack setup cards vertically
- Full width cards
- Simplified table (show only essential columns)
- Hamburger menu for navigation

**Upload:**
- Full width upload zone
- Larger touch targets
- Bottom sheet for validation results

**History Table:**
- Show cards instead of table
- Swipe left to delete
- Tap to view details

### Tablet (768px - 1024px)

- 2-column grid for setup cards
- Responsive table (horizontal scroll if needed)
- Side panel for filters

### Desktop (> 1024px)

- 3-column grid for setup cards
- Full table display
- Side-by-side layouts
- Hover effects

---

## 🎨 Component Library Recommendations

### If using React:

**Material-UI:**
```bash
npm install @mui/material @emotion/react @emotion/styled
```

**Ant Design:**
```bash
npm install antd
```

**Tailwind CSS:**
```bash
npm install -D tailwindcss postcss autoprefixer
```

### If using Vue:

**Vuetify:**
```bash
npm install vuetify
```

**Element Plus:**
```bash
npm install element-plus
```

### Pre-built Components to Use:

- **Table**: Material-UI DataGrid / Ant Design Table
- **Upload**: react-dropzone / vue-dropzone
- **Forms**: Formik / VeeValidate
- **Notifications**: react-toastify / vue-toastification
- **Modals**: react-modal / @headlessui/react

---

## 🎯 Key UI/UX Principles

1. **Loading States**: Show spinner during API calls
2. **Error Handling**: Clear error messages with retry options
3. **Success Feedback**: Toast notifications for successful actions
4. **Empty States**: Friendly messages when no data
5. **Confirmation**: Ask before deleting uploads
6. **Mobile-First**: Design for mobile, scale up
7. **Accessibility**: Keyboard navigation, screen reader support
8. **Performance**: Lazy load, paginate large lists

---

These wireframes should give your frontend developer a clear visual guide for implementation!
