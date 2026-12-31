# Cloud Resource / Environment Monitor Log

A full-stack MERN application for tracking, monitoring, and managing cloud resources across environments (Production, Staging, Development) with real-time CRUD operations, search/filtering, and MongoDB Atlas persistence.

## Features & Functionality
- **Dashboard Summary Cards:** Live counters for Total Resources, Healthy, Degraded, and Down statuses.
- **Full CRUD Operations:** Add, view, edit, and delete cloud resources with instant UI updates.
- **Search & Multi-Filter:** Search resources by name or region, and filter by Environment or Status with a quick Clear Filters option.
- **Validation & Error Handling:** Backend Mongoose schema validation (including URL format validation) and centralized Express error-handling middleware.
- **Persistent Cloud Storage:** All data is stored and synced with MongoDB Atlas.

## Technologies Used
- **Frontend:** React.js, Vite, Axios, Custom CSS (dark-themed dashboard)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas with Mongoose ODM
- **AI Development Tool:** Code0 VS Code Extension (`frigga.code0`)

## Application Architecture
```text
frigga-mern-app/
├── backend/
│   ├── controllers/resourceController.js   # CRUD business logic
│   ├── middleware/errorHandler.js          # Centralized error handling
│   ├── models/Resource.js                  # Mongoose schema & URL validation
│   ├── routes/resourceRoutes.js            # Express REST API routes
│   ├── .env.example                        # Environment variable template
│   └── server.js                           # Entry point & MongoDB connection
└── frontend/
    ├── src/api/resources.js                # Axios API helper functions
    ├── src/components/Dashboard.jsx        # Summary stats cards
    ├── src/components/ResourceForm.jsx     # Add/Edit resource modal form
    ├── src/components/ResourceTable.jsx    # Resource table & action buttons
    ├── src/components/SearchFilters.jsx    # Search bar & dropdown filters
    ├── src/App.jsx                         # Main application layout & state
    └── src/App.css                         # Styling
