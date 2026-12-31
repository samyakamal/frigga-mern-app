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
```
Setup & Installation
Clone the repository:

Bash
git clone [https://github.com/samyakamal/frigga-mern-app.git](https://github.com/samyakamal/frigga-mern-app.git)
cd frigga-mern-app
Backend setup:

Bash
cd backend
npm install
Create a .env file in backend/ using backend/.env.example:

Code snippet
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
Frontend setup:

Bash
cd ../frontend
npm install
Instructions to Run
Start the Backend Server (from backend/):

Bash
npm run dev
Runs on http://localhost:5000

Start the Frontend Dev Server (in a new terminal, from frontend/):

Bash
npm run dev
Open http://localhost:5173 in your browser.
Screenshots
<img width="836" height="368" alt="image" src="https://github.com/user-attachments/assets/13c58482-28ef-4ab9-a89f-7a924426c856" />
<img width="958" height="426" alt="image" src="https://github.com/user-attachments/assets/32aa82be-7a19-4114-a8da-e1abae6a2543" />
AI Development Experience (Code0 VS Code Extension)
I used the Code0 VS Code Extension throughout the development lifecycle to accelerate scaffolding, UI generation, and debugging while independently reviewing, testing, and validating every piece of code.

Specific Tasks Where I Used Code0
Backend MVC Scaffolding & Schema Design

How it helped: Generated the initial Express server, routes, controller structure, and Mongoose Resource schema.

Independent verification: Configured my MongoDB Atlas connection string securely in .env, tested the API endpoints locally, and verified schema validation errors when submitting malformed URLs.

Outcome: A clean, modular REST API running on port 5000.

Frontend Dashboard & Component Structure

How it helped: Built the React components (Dashboard, ResourceForm, ResourceTable, SearchFilters) and dark-mode CSS.

Independent verification: Tested the UI live on localhost:5173, verified layout responsiveness, and confirmed the summary counters updated dynamically on resource creation.

Outcome: A clean, user-friendly monitoring dashboard.

Axios API Integration

How it helped: Wired src/api/resources.js to connect React state cleanly to the backend /api/resources endpoints.

Independent verification: Added, viewed, and refreshed resources to confirm end-to-end persistence in MongoDB Atlas.

Outcome: Reliable client-server communication with proper error feedback.

Debugging Validation & Environment Configuration

How it helped: Assisted in inspecting validation errors and reviewing .gitignore rules to protect secrets.

Independent verification: Checked git status -u before pushing to confirm backend/.env and node_modules/ were completely excluded from Git tracking.

Outcome: A secure, working public repository ready for evaluation.

Known Limitations
Currently configured to run locally (localhost:5173 and localhost:5000); no live cloud deployment or user authentication is implemented yet.

Resource status updates are managed manually rather than through automated live health-check polling.

