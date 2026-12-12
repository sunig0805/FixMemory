# FixMemory – Developer Debugging Memory and Intelligence System

**Debug once. Remember forever. Improve continuously.**

![React](https://img.shields.io/badge/Frontend-React-blue)
![Node.js](https://img.shields.io/badge/Backend-Node.js-green)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-green)
![Tests](https://img.shields.io/badge/Tests-12%2F12%20Passed-brightgreen)
![Build](https://img.shields.io/badge/Build-Passing-brightgreen)
![ESLint](https://img.shields.io/badge/ESLint-Passing-brightgreen)

## 1. Project Overview

FixMemory is a full-stack MERN application that helps developers store, organize and reuse solutions to software errors.

Developers often spend valuable time solving errors that they have already encountered. FixMemory addresses this problem by providing a personal debugging knowledge base where developers can record errors, identify root causes, save solutions and track their debugging progress.

The application also uses a keyword-based similarity algorithm to recommend previously resolved errors and estimate the time saved by reusing existing solutions.

This project was developed as part of the Frigga Cloud Software Developer Internship Practical Challenge.

## 2. Problem Statement

During software development, developers frequently encounter errors related to databases, frontend frameworks, backend services, dependencies and configurations.

After solving an error, developers may forget the exact steps they followed. When the same error occurs again, they may spend additional time searching for the solution.

FixMemory provides a centralized platform to preserve debugging knowledge and reduce repetitive debugging effort.

## 3. Project Objectives

- Create a centralized debugging knowledge base.
- Reduce repetitive debugging effort.
- Recommend previously resolved errors.
- Track successful and unsuccessful debugging attempts.
- Monitor recurring technical problems.
- Estimate time saved through solution reuse.
- Help developers improve their technical knowledge.

## 4. Key Features

### Interactive Homepage

- Animated landing page.
- Interactive visual elements.
- Full-screen navigation menu.
- Modern user interface.
- Light and dark theme support.

### Dashboard

- Total recorded errors.
- Resolved and unresolved errors.
- Resolution success rate.
- Estimated time savings.
- Error category distribution.
- Recent debugging records.

### Error Vault

- Create new error records.
- View existing records.
- Edit and delete records.
- Search by title, error message, technology and solution.
- Filter by category and resolution status.
- Sort by creation date and reuse count.
- Store root causes, solutions and prevention notes.

### Smart Search

- Search for previously resolved errors.
- Calculate keyword-based similarity percentages.
- Rank matching solutions.
- Copy saved solutions.
- Record solution reuse.
- Calculate estimated debugging time savings.

### Debugging Journey

- Record individual debugging attempts.
- Track successful and failed attempts.
- Record time spent on each attempt.
- View the debugging process through a timeline.

### Learning Analytics

- Identify frequently occurring error categories.
- Monitor resolution performance.
- Track recurring errors.
- Identify frequently reused solutions.
- Provide rule-based learning recommendations.

## 5. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Frontend Build Tool | Vite |
| Backend | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB Atlas |
| Database Modeling | Mongoose |
| API Communication | Axios |
| Styling | CSS |
| Animations | Motion |
| Icons | Lucide React |
| Testing | Node.js Test Runner |
| Code Quality | ESLint |
| Version Control | Git and GitHub |
| AI Development Assistant | Code0 |
| Development Environment | Visual Studio Code |

## 6. System Architecture

FixMemory follows a modular architecture that separates the user interface, API communication, business logic and database operations.

```text
                  USER
                    |
                    v
            REACT FRONTEND
                    |
                    v
             AXIOS SERVICE
                    |
              HTTP / JSON
                    |
                    v
            EXPRESS REST API
                    |
                    v
               API ROUTES
                    |
                    v
              CONTROLLERS
                    |
          +---------+---------+
          |                   |
          v                   v
   Similarity Utility    Mongoose Models
                              |
                              v
                        MongoDB Atlas
```

### Frontend

The React frontend provides the user interface and handles user interactions, forms, navigation and data visualization.

### Backend

The Express backend processes API requests, validates input, performs database operations and calculates application statistics.

### Database

MongoDB Atlas stores error records, debugging attempts, solutions, recurrence counts and estimated time savings.

### Similarity Utility

A separate utility function calculates similarity scores between search queries and saved error records.

## 7. Project Structure

```text
FixMemory/
|
|-- backend/
|   |-- config/
|   |   |-- db.js
|   |
|   |-- controllers/
|   |   |-- errorController.js
|   |
|   |-- models/
|   |   |-- ErrorRecord.js
|   |
|   |-- routes/
|   |   |-- errorRoutes.js
|   |
|   |-- utils/
|   |   |-- similarity.js
|   |
|   |-- tests/
|   |   |-- similarity.test.js
|   |
|   |-- .env.example
|   |-- package.json
|   |-- server.js
|
|-- frontend/
|   |-- src/
|   |   |-- components/
|   |   |   |-- AnimatedOrb.jsx
|   |   |   |-- ErrorForm.jsx
|   |   |   |-- FullscreenMenu.jsx
|   |   |   |-- Sidebar.jsx
|   |   |   |-- StatCard.jsx
|   |   |
|   |   |-- pages/
|   |   |   |-- LandingPage.jsx
|   |   |   |-- Dashboard.jsx
|   |   |   |-- ErrorVault.jsx
|   |   |   |-- SmartSearch.jsx
|   |   |   |-- DebuggingJourney.jsx
|   |   |   |-- Analytics.jsx
|   |   |
|   |   |-- services/
|   |   |   |-- api.js
|   |   |
|   |   |-- App.jsx
|   |   |-- App.css
|   |   |-- Landing.css
|   |   |-- Workspace.css
|   |   |-- index.css
|   |   |-- main.jsx
|   |
|   |-- .env.example
|   |-- package.json
|
|-- docs/
|   |-- screenshots/
|   |-- code0/
|       |-- activity-1.md
|       |-- activity-2.md
|       |-- activity-3.md
|       |-- activity-4.md
|
|-- .gitignore
|-- README.md
```

## 8. Database Design

The application uses an ErrorRecord model to store debugging information.

| Field | Description |
|---|---|
| title | Name of the error |
| errorMessage | Original error message |
| technology | Technology associated with the error |
| category | Classification of the error |
| rootCause | Reason behind the error |
| solution | Steps used to resolve the error |
| prevention | Suggestions to avoid the error |
| status | Resolved or Unresolved |
| attempts | List of debugging attempts |
| timeSpent | Original debugging duration |
| recurrenceCount | Number of recorded solution reuses |
| timeSaved | Total estimated time saved |
| createdAt | Record creation timestamp |
| updatedAt | Record update timestamp |

Each debugging attempt contains a description, result and time spent.

## 9. Smart Search Algorithm

FixMemory uses Jaccard similarity to calculate the similarity between a search query and previously recorded error messages.

### Working Process

1. Convert both input strings into lowercase.
2. Remove punctuation and special characters.
3. Split the strings into individual words.
4. Remove words containing fewer than three characters.
5. Remove duplicate words.
6. Identify common unique words.
7. Calculate the similarity percentage.
8. Rank matching resolved records.

### Formula

```text
Similarity = (Common Unique Words / Total Unique Words) × 100
```

### Example

```text
Search Query:
MongoDB connection failed

Saved Error:
MongoDB connection timeout

Common Words:
MongoDB, connection

Total Unique Words:
MongoDB, connection, failed, timeout

Similarity = (2 / 4) × 100

Similarity = 50%
```

The application compares the query against both the saved error title and error message and uses the higher similarity score.

Only resolved errors are recommended because the main purpose of Smart Search is to help developers find working solutions.

The algorithm does not require an external AI API.

## 10. Time Savings Calculation

FixMemory estimates the time saved whenever a developer reuses an existing solution.

### Formula

```text
Estimated Time Saved =
Maximum(0, Original Debugging Time - Reuse Time)
```

### Example

```text
Original Debugging Time = 30 minutes
Solution Reuse Time = 5 minutes

Estimated Time Saved = 30 - 5

Estimated Time Saved = 25 minutes
```

Time savings are accumulated across multiple recorded solution reuses.

These values are estimates based on the durations entered by the user.

## 11. REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/health | Check API health |
| GET | /api/errors | Retrieve all error records |
| POST | /api/errors | Create a new error record |
| PUT | /api/errors/:id | Update an existing error record |
| DELETE | /api/errors/:id | Delete an error record |
| GET | /api/errors/search?q=query | Search similar resolved errors |
| GET | /api/errors/stats | Retrieve application statistics |
| POST | /api/errors/:id/attempts | Record a debugging attempt |
| POST | /api/errors/:id/recurrence | Record solution reuse |

## 12. Installation and Setup

### Prerequisites

Make sure the following are available:

- Node.js 24 or a compatible version
- npm
- Git
- MongoDB Atlas account or a compatible MongoDB instance
- Visual Studio Code or another code editor

### Step 1 – Download the Project

Clone this GitHub repository or download it as a ZIP file.

Open the FixMemory folder in Visual Studio Code.

### Step 2 – Backend Setup

Open a terminal in the project root.

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder using `.env.example` as a reference.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
FRONTEND_URL=http://localhost:5173
```

Replace the MongoDB connection string with your own database connection string.

For MongoDB Atlas, create a database user and configure network access for your development machine.

Start the backend server:

```bash
npm run dev
```

Expected terminal output:

```text
MongoDB connected successfully
Server running on port 5000
```

Backend URL:

http://localhost:5000

API health check:

http://localhost:5000/api/health

### Step 3 – Frontend Setup

Open another terminal from the project root.

```bash
cd frontend
npm install
```

The frontend uses the following default API URL:

```env
VITE_API_URL=http://localhost:5000/api
```

A frontend `.env` file can be created using `.env.example` if a different API URL is required.

Start the frontend:

```bash
npm run dev
```

Open the application in your browser:

http://localhost:5173

Keep both the backend and frontend terminals running.

## 13. Application Screenshots

### 13.1 Homepage

The homepage introduces FixMemory through an animated and interactive interface.

![Homepage](docs/screenshots/Homepage1.png)

![Homepage Features](docs/screenshots/Homepage2.png)

![Homepage Section](docs/screenshots/Homepage3.png)

### 13.2 Full-Screen Navigation

The navigation menu provides access to the main application modules.

![Navigation Menu](docs/screenshots/menu.png)

### 13.3 Dashboard

The dashboard provides an overview of recorded errors, resolution performance and debugging statistics.

![Dashboard with Records](docs/screenshots/Dashboard%20with%20records.png)

![Dashboard Overview](docs/screenshots/Dashboard2.png)

![Dashboard Additional View](docs/screenshots/Dashboard3.png)

### 13.4 Error Vault

The Error Vault allows developers to manage and organize their debugging knowledge.

![Error Vault](docs/screenshots/Error%20Vault.png)

### 13.5 Capture Error Form

The error capture form collects error information, debugging details and solutions.

![Capture Error Form](docs/screenshots/Capture%20Error%20form.png)

### 13.6 Smart Search

Smart Search recommends similar resolved errors using keyword-based similarity matching.

![Smart Search Results](docs/screenshots/Smart%20Search%20results.png)

### 13.7 Debugging Journey

The Debugging Journey module displays debugging attempts and their outcomes.

![Debugging Journey](docs/screenshots/Debugging%20Journey.png)

![Debugging Journey Details](docs/screenshots/Debugging%20Journey2.png)

### 13.8 Learning Analytics

The analytics module provides insights into recurring errors, learning opportunities and debugging performance.

![Learning Analytics](docs/screenshots/Learning%20Analytics.png)

## 14. Testing and Code Quality

Testing was performed to verify the similarity algorithm and check frontend code quality.

### Backend Unit Testing

The Node.js built-in test runner was used to test the similarity algorithm.

| Test Case | Result |
|---|---|
| Identical error messages | Passed |
| Partially matching error messages | Passed |
| Different error messages | Passed |
| Empty input | Passed |
| Both inputs are empty | Passed |
| Case insensitive matching | Passed |
| Punctuation handling | Passed |
| Different word order | Passed |
| Invalid input handling | Passed |
| Repeated words do not affect similarity | Passed |
| Similarity is symmetric | Passed |
| Single common word | Passed |

### Final Backend Test Results

```text
Tests: 12
Passed: 12
Failed: 0
Cancelled: 0
Skipped: 0
Duration: 182.127 ms
```

### Frontend Code Quality

ESLint was used to identify JavaScript and React code quality issues.

Final results:

```text
Errors: 0
Warnings: 0
Status: Passed
```

### Production Build

The React application was successfully compiled using Vite.

```text
Modules transformed: 2737
Build time: 818 ms
Status: Successful
```

### Final Verification Summary

| Verification | Result |
|---|---|
| MongoDB connection | Successful |
| Backend similarity unit tests | 12/12 Passed |
| Frontend ESLint | Passed |
| Frontend production build | Passed |

All 12 backend unit tests, frontend ESLint checks and the production build passed after the final code improvements.

These checks do not represent complete automated API integration or end-to-end test coverage.

### Run Tests

Backend:

```bash
cd backend
npm test
```

Frontend:

```bash
cd frontend
npm run lint
npm run build
```

## 15. Code0 AI-Assisted Development

Code0 was used during the development and review process to identify potential issues, improve validation and assist with testing.

Instead of directly accepting every AI-generated suggestion, I reviewed the recommendations against the project requirements and existing implementation.

### Activity 1 – Backend Validation and Error Handling

Code0 helped review the backend controllers and identify potential validation issues.

Improvements included:

- Required-field validation.
- Debugging attempt validation.
- Positive solution reuse duration validation.
- Improved validation for resolved error records.

I rejected suggestions that conflicted with the intended recurrence tracking and time savings calculations.

[View Activity 1 Documentation](docs/code0/activity-1.md)

### Activity 2 – Similarity Algorithm and Unit Testing

Code0 helped identify possible edge cases and suggest unit tests for the similarity algorithm.

I manually verified the expected similarity percentages and corrected inaccurate AI-generated test expectations.

The final similarity algorithm passed all 12 automated unit tests.

[View Activity 2 Documentation](docs/code0/activity-2.md)

### Activity 3 – Frontend Validation and Accessibility

Code0 reviewed frontend components and suggested improvements related to input validation and accessibility.

Improvements included:

- Required-field validation.
- Numeric input validation.
- Solution validation for resolved records.
- Accessible category selection.

Optional fields were retained according to the application's requirements.

[View Activity 3 Documentation](docs/code0/activity-3.md)

### Activity 4 – Final Integration and Security Review

Code0 reviewed the overall frontend and backend implementation.

I independently evaluated its suggestions and identified several incorrect assumptions regarding existing navigation and validation functionality.

Selected improvements included:

- Configurable CORS origin.
- Improved server error handling.
- Backend environment configuration example.
- Defensive checks for missing selected records.
- Default empty arrays for record-based components.

After the final improvements, the backend unit tests, frontend lint checks and production build passed successfully.

[View Activity 4 Documentation](docs/code0/activity-4.md)

### AI-Assisted Development Summary

| Activity | Purpose | Outcome |
|---|---|---|
| Activity 1 | Backend review | Improved validation |
| Activity 2 | Algorithm testing | 12 unit tests passed |
| Activity 3 | Frontend review | Improved validation and accessibility |
| Activity 4 | Integration review | Improved configuration and defensive checks |

### Learning Outcome

Using Code0 helped me understand the importance of reviewing AI-generated code suggestions rather than accepting them without verification.

I learned how to identify incorrect assumptions, validate algorithm results, improve error handling and evaluate suggestions based on actual project requirements.

## 16. Challenges Faced and Solutions

### MongoDB DNS Connection Issue

During backend development, the MongoDB Atlas connection initially failed with a DNS-related error.

I investigated the connection issue and configured public DNS servers using the Node.js DNS module.

### MongoDB Authentication Issue

The database connection initially failed because the database credentials were rejected.

I corrected the database user credentials and connection configuration.

### Frontend CSS Import Issue

Vite failed to resolve a stylesheet import during frontend development.

I corrected the stylesheet location and verified the import path.

### React Hook Validation Issue

ESLint identified synchronous state updates inside a React effect.

I separated the initial asynchronous data-loading process from the manual refresh function.

After the correction, ESLint completed successfully without errors or warnings.

### AI-Generated Review Inaccuracies

Some Code0 suggestions contained incorrect assumptions about existing application functionality.

I compared these suggestions with the current implementation and accepted only relevant improvements.

## 17. Security and Error Handling

The application includes basic security and validation practices:

- Database credentials are stored in environment variables.
- Sensitive environment files are excluded from Git tracking.
- Required fields are validated.
- Invalid debugging durations are rejected.
- Unknown API endpoints return appropriate error responses.
- Internal server error details are not returned to clients.
- CORS origin is configurable.
- Defensive checks help prevent unexpected frontend runtime errors.

The application is intended for single-user development use and does not currently provide authentication or production-grade access control.

## 18. Current Limitations

- User authentication is not implemented.
- Multi-user workspaces are not supported.
- Similarity matching is keyword-based rather than semantic.
- Time savings depend on user-entered debugging durations.
- Large-scale database performance has not been evaluated.
- Concurrent record updates require further testing.
- Complete automated API integration and end-to-end testing are not implemented.

## 19. Future Enhancements

- User authentication and authorization.
- Personal and team workspaces.
- Semantic search using AI embeddings.
- Automatic error capture through IDE integration.
- Export debugging reports.
- Advanced learning recommendations.
- Automated API integration testing.
- Cloud deployment.
- Collaborative debugging knowledge sharing.

## 20. Skills Demonstrated

- Full-stack MERN development.
- React component-based architecture.
- REST API development.
- MongoDB database integration.
- JavaScript programming.
- Input validation and error handling.
- Algorithm implementation.
- Automated unit testing.
- Responsive frontend development.
- Git and GitHub version control.
- Technical documentation.
- AI-assisted software development.
- Independent problem-solving and verification.

## 21. Developer

**Sunidhi Gudapati**

B.Tech – Fourth Year

**Project:** FixMemory – Developer Debugging Memory and Intelligence System

**Developed for:** Frigga Cloud Software Developer Internship Practical Challenge

## 22. Conclusion

FixMemory provides a practical approach to preserving debugging knowledge and reducing repetitive development effort.

By combining error management, similarity matching, debugging timelines and learning analytics, the application helps developers organize their technical experiences and reuse previously discovered solutions.

The project demonstrates full-stack development, database integration, algorithm implementation, software testing and responsible AI-assisted development.

---

**FixMemory – Debug once. Remember forever. Improve continuously.**