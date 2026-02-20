# DIWA API Testing Guide

Quick reference for testing APIs with curl/Postman before frontend implementation.

---

## 🔑 Step 1: Login and Get Token

```bash
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=admin@diwa.fi&password=admin123"
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer"
}
```

**Save this token!** Use it in all subsequent requests.

---

## 👤 Step 2: Get Current User Info

```bash
TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

curl http://localhost:8000/api/auth/me \
  -H "Authorization: Bearer $TOKEN"
```

**Response:**
```json
{
  "id": 1,
  "email": "admin@diwa.fi",
  "full_name": "DIWA Administrator",
  "organization": "University of Oulu",
  "role": "admin",
  "is_active": true,
  "created_at": "2026-01-01T00:00:00Z"
}
```

---

## 📋 Step 3: Import Template (Admin Only)

```bash
curl -X POST http://localhost:8000/api/setups/import-template \
  -H "Authorization: Bearer $TOKEN" \
  -F "file=@/path/to/template.xlsx" \
  -F "override_existing=false"
```

**Response:**
```json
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

---

## 📊 Step 4: List My Data Setups (Researcher)

```bash
curl http://localhost:8000/api/setups/my-setups \
  -H "Authorization: Bearer $TOKEN"
```

**Response:**
```json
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
  }
]
```

---

## 🔍 Step 5: Get Setup Details

```bash
curl http://localhost:8000/api/setups/my-setups/1 \
  -H "Authorization: Bearer $TOKEN"
```

**Response:**
```json
{
  "id": 1,
  "supersite_name": "Oulanka",
  "longitude_etrs": 323670.0,
  "latitude_etrs": 7063586.41,
  "altitude_n2000": 123.4,
  "native_crs": "EPSG:3067",
  "sensor_label": "Temperature Sensor A",
  "instrument_producer": "Vaisala",
  "instrument_model": "HMP155",
  "observation_category": "Land-Atmosphere",
  "parameters_measured": ["temperature", "humidity"],
  "parameter_units": ["degC", "percent"],
  "parameter_min": [-50.0, 0.0],
  "parameter_max": [60.0, 100.0],
  "temporal_resolution": "5min",
  "expected_format": "CSV",
  "contact_person_email": "researcher@oulu.fi",
  "upload_count": 15,
  "last_upload": "2026-02-10T14:30:00Z"
}
```

---

## 📤 Step 6: Upload CSV File

```bash
curl -X POST http://localhost:8000/api/uploads/for-setup/1 \
  -H "Authorization: Bearer $TOKEN" \
  -F "file=@temperature_data.csv" \
  -F "notes=Test upload from February 10"
```

**Response:**
```json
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

---

## ✅ Step 7: Check Upload Status

```bash
curl http://localhost:8000/api/uploads/42 \
  -H "Authorization: Bearer $TOKEN"
```

**Response (Valid):**
```json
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
      "message": "Value close to maximum",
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

**Response (Invalid):**
```json
{
  "id": 43,
  "status": "invalid",
  "validation_errors": [
    {
      "row": 23,
      "column": "temperature",
      "message": "Value exceeds maximum",
      "value": 65.2,
      "expected": "<= 60"
    },
    {
      "row": 89,
      "column": "humidity",
      "message": "Missing value",
      "value": null
    }
  ],
  "rows_total": 288,
  "rows_valid": 285,
  "rows_invalid": 3
}
```

---

## 📜 Step 8: Get Upload History

```bash
# All uploads
curl http://localhost:8000/api/uploads/my-history \
  -H "Authorization: Bearer $TOKEN"

# Filter by setup
curl "http://localhost:8000/api/uploads/my-history?setup_id=1" \
  -H "Authorization: Bearer $TOKEN"

# Filter by status
curl "http://localhost:8000/api/uploads/my-history?status=valid" \
  -H "Authorization: Bearer $TOKEN"

# Pagination
curl "http://localhost:8000/api/uploads/my-history?skip=0&limit=10" \
  -H "Authorization: Bearer $TOKEN"
```

**Response:**
```json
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
    "rows_total": 288,
    "rows_valid": 288,
    "rows_invalid": 0,
    "kafka_published": true
  }
]
```

---

## 🗑️ Step 9: Delete Upload

```bash
curl -X DELETE http://localhost:8000/api/uploads/42 \
  -H "Authorization: Bearer $TOKEN"
```

**Response:**
```json
{
  "message": "Upload deleted successfully"
}
```

---

## 📊 Step 10: Get Setup Statistics

```bash
curl http://localhost:8000/api/setups/1/statistics \
  -H "Authorization: Bearer $TOKEN"
```

**Response:**
```json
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

---

## 👥 Admin: List All Setups

```bash
curl "http://localhost:8000/api/setups/?skip=0&limit=100&active_only=true" \
  -H "Authorization: Bearer $TOKEN"
```

---

## 👥 Admin: List All Users

```bash
curl http://localhost:8000/api/auth/users \
  -H "Authorization: Bearer $TOKEN"
```

**Response:**
```json
[
  {
    "id": 1,
    "email": "admin@diwa.fi",
    "full_name": "DIWA Administrator",
    "organization": "University of Oulu",
    "role": "admin",
    "is_active": true,
    "created_at": "2026-01-01T00:00:00Z"
  },
  {
    "id": 2,
    "email": "researcher@oulu.fi",
    "full_name": "John Researcher",
    "organization": "University of Oulu",
    "role": "researcher",
    "is_active": true,
    "created_at": "2026-02-01T10:00:00Z"
  }
]
```

---

## 👥 Admin: Create User

```bash
curl -X POST http://localhost:8000/api/auth/register \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "new.researcher@oulu.fi",
    "password": "changeme123",
    "full_name": "New Researcher",
    "organization": "University of Oulu",
    "role": "researcher"
  }'
```

**Response:**
```json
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

---

## 🧪 Postman Collection

Import this into Postman:

```json
{
  "info": {
    "name": "DIWA API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Auth",
      "item": [
        {
          "name": "Login",
          "request": {
            "method": "POST",
            "header": [],
            "body": {
              "mode": "urlencoded",
              "urlencoded": [
                {"key": "username", "value": "admin@diwa.fi"},
                {"key": "password", "value": "admin123"}
              ]
            },
            "url": "{{base_url}}/api/auth/login"
          }
        },
        {
          "name": "Get Current User",
          "request": {
            "method": "GET",
            "header": [
              {"key": "Authorization", "value": "Bearer {{token}}"}
            ],
            "url": "{{base_url}}/api/auth/me"
          }
        }
      ]
    },
    {
      "name": "Setups",
      "item": [
        {
          "name": "List My Setups",
          "request": {
            "method": "GET",
            "header": [
              {"key": "Authorization", "value": "Bearer {{token}}"}
            ],
            "url": "{{base_url}}/api/setups/my-setups"
          }
        },
        {
          "name": "Get Setup Details",
          "request": {
            "method": "GET",
            "header": [
              {"key": "Authorization", "value": "Bearer {{token}}"}
            ],
            "url": "{{base_url}}/api/setups/my-setups/1"
          }
        }
      ]
    },
    {
      "name": "Uploads",
      "item": [
        {
          "name": "Upload File",
          "request": {
            "method": "POST",
            "header": [
              {"key": "Authorization", "value": "Bearer {{token}}"}
            ],
            "body": {
              "mode": "formdata",
              "formdata": [
                {"key": "file", "type": "file"},
                {"key": "notes", "value": "Test upload"}
              ]
            },
            "url": "{{base_url}}/api/uploads/for-setup/1"
          }
        },
        {
          "name": "Get Upload History",
          "request": {
            "method": "GET",
            "header": [
              {"key": "Authorization", "value": "Bearer {{token}}"}
            ],
            "url": "{{base_url}}/api/uploads/my-history"
          }
        }
      ]
    }
  ],
  "variable": [
    {"key": "base_url", "value": "http://localhost:8000"},
    {"key": "token", "value": ""}
  ]
}
```

---

## 🔍 Testing Workflow

### 1. Test Authentication
```bash
# Login
TOKEN=$(curl -s -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=admin@diwa.fi&password=admin123" | jq -r '.access_token')

echo "Token: $TOKEN"

# Get user info
curl http://localhost:8000/api/auth/me \
  -H "Authorization: Bearer $TOKEN"
```

### 2. Test Setup Management (Admin)
```bash
# Import template
curl -X POST http://localhost:8000/api/setups/import-template \
  -H "Authorization: Bearer $TOKEN" \
  -F "file=@template.xlsx"

# List all setups
curl http://localhost:8000/api/setups/ \
  -H "Authorization: Bearer $TOKEN"
```

### 3. Test Setup Access (Researcher)
```bash
# Login as researcher
RES_TOKEN=$(curl -s -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=researcher@oulu.fi&password=password123" | jq -r '.access_token')

# Get my setups (should only see assigned ones)
curl http://localhost:8000/api/setups/my-setups \
  -H "Authorization: Bearer $RES_TOKEN"
```

### 4. Test File Upload
```bash
# Create test CSV
echo "timestamp,temperature,humidity
2026-02-10 00:00:00,8.5,65.2
2026-02-10 00:05:00,8.3,66.1" > test_data.csv

# Upload
UPLOAD_RESPONSE=$(curl -s -X POST http://localhost:8000/api/uploads/for-setup/1 \
  -H "Authorization: Bearer $RES_TOKEN" \
  -F "file=@test_data.csv")

echo "$UPLOAD_RESPONSE" | jq

# Get upload ID
UPLOAD_ID=$(echo "$UPLOAD_RESPONSE" | jq -r '.upload_id')

# Check status
curl http://localhost:8000/api/uploads/$UPLOAD_ID \
  -H "Authorization: Bearer $RES_TOKEN"
```

### 5. Test Upload History
```bash
# Get history
curl http://localhost:8000/api/uploads/my-history \
  -H "Authorization: Bearer $RES_TOKEN"

# Filter by setup
curl "http://localhost:8000/api/uploads/my-history?setup_id=1" \
  -H "Authorization: Bearer $RES_TOKEN"
```

---

## 🐛 Common Issues

### Issue: 401 Unauthorized
**Cause**: Token expired or invalid
**Fix**: Login again to get new token

### Issue: 403 Forbidden
**Cause**: User role doesn't have permission
**Fix**: Check if endpoint requires admin role

### Issue: 404 Not Found
**Cause**: Setup ID doesn't exist or doesn't belong to user
**Fix**: List available setups first, use valid ID

### Issue: 422 Validation Error
**Cause**: Missing required fields or invalid data format
**Fix**: Check request body matches expected format

---

## 📝 Quick Reference Card

```
┌─────────────────────────────────────────────┐
│ DIWA API Quick Reference                    │
├─────────────────────────────────────────────┤
│ Base URL: http://localhost:8000            │
│                                             │
│ Auth:                                       │
│   POST /api/auth/login                     │
│   GET  /api/auth/me                        │
│                                             │
│ Setups (Researcher):                        │
│   GET  /api/setups/my-setups               │
│   GET  /api/setups/my-setups/{id}          │
│   GET  /api/setups/{id}/statistics         │
│                                             │
│ Uploads (Researcher):                       │
│   POST   /api/uploads/for-setup/{id}       │
│   GET    /api/uploads/my-history           │
│   GET    /api/uploads/{id}                 │
│   DELETE /api/uploads/{id}                 │
│                                             │
│ Admin:                                      │
│   POST  /api/setups/import-template        │
│   GET   /api/setups/                       │
│   GET   /api/auth/users                    │
│   POST  /api/auth/register                 │
│                                             │
│ Headers (all except login):                 │
│   Authorization: Bearer <token>            │
└─────────────────────────────────────────────┘
```

---

**Test all endpoints before starting frontend development!**
