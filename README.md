
# FixMemory – Developer Debugging Memory and Intelligence System

> Debug once. Remember forever. Improve continuously.

![React](https://img.shields.io/badge/React-Frontend-61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933)
![Express](https://img.shields.io/badge/Express-API-black)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248)
![Tests](https://img.shields.io/badge/Tests-12%20Passed-brightgreen)
![Build](https://img.shields.io/badge/Build-Passed-brightgreen)
![Code0](https://img.shields.io/badge/Code0-4%20Activities-orange)

## 1. Project Overview

FixMemory is a full-stack MERN application developed to help developers store, organize and reuse solutions to software errors.

Developers often face similar technical problems multiple times. Searching for the same solution repeatedly consumes time and reduces productivity.

FixMemory provides a personal debugging knowledge base where developers can record errors, identify their root causes, save solutions, track debugging attempts and find previously resolved problems.

The application was developed as part of the Frigga Cloud Software Developer Internship Practical Challenge.

## 2. Problem Statement

During software development, developers frequently encounter errors related to databases, dependencies, frontend applications, backend services and configuration.

Once an error is resolved, its solution is often forgotten or stored in an unorganized manner.

This creates problems such as:

- Repeated debugging of similar errors.
- Loss of previously discovered solutions.
- Difficulty tracking failed debugging attempts.
- Unnecessary time spent searching for solutions.
- Limited understanding of recurring technical problems.

FixMemory addresses these problems by maintaining a structured and searchable debugging memory.

## 3. Project Objectives

- Build a functional full-stack MERN application.
- Create a centralized debugging knowledge base.
- Identify similar previously resolved errors.
- Track successful and unsuccessful debugging attempts.
- Calculate estimated time saved through solution reuse.
- Provide useful learning and debugging insights.
- Implement input validation and error handling.
- Use Code0 responsibly during development and testing.

## 4. Key Features

### Interactive Landing Page

- Animated visual elements.
- Interactive navigation menu.
- Modern and responsive interface.
- Light and dark theme support.
- Direct navigation to application modules.

### Dashboard

- Total recorded errors.
- Resolved and unresolved errors.
- Resolution rate.
- Estimated debugging time saved.
- Error category distribution.
- Recent debugging records.

### Error Vault

- Create new error records.
- View existing error records.
- Update and delete records.
- Store error messages and technologies.
- Record root causes, solutions and prevention methods.
- Search and filter records.
- Sort records by date or recurrence.
- Copy saved solutions.

### Smart Search

- Search previously resolved errors.
- Compare error messages using keyword similarity.
- Display similarity percentages.
- Recommend relevant stored solutions.
- Record repeated errors.
- Calculate estimated time saved.

### Debugging Journey

- Record individual debugging attempts.
- Identify successful and failed attempts.
- Track time spent on each attempt.
- Display debugging history as a timeline.
- Understand how an error was investigated and resolved.

### Learning Analytics

- Analyze recurring technical problems.
- Display resolution statistics.
- Identify frequently reused solutions.
- Track unsuccessful debugging attempts.
- Provide rule-based learning recommendations.
- Display knowledge health indicators.

## 5. Technology Stack

| Technology | Purpose |
|------------|---------|
| React.js | Frontend development |
| Vite | Frontend development and build tool |
| JavaScript | Application programming |
| CSS | Styling and responsive design |
| Motion | Animations and transitions |
| Lucide React | Application icons |
| Axios | Frontend API communication |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modeling and operations |
| dotenv | Environment configuration |
| CORS | Cross-origin communication |
| Node.js Test Runner | Unit testing |
| ESLint | Frontend code quality |
| Git and GitHub | Version control |
| Code0 | AI-assisted development and review |
| VS Code | Development environment |

## 6. System Architecture

FixMemory follows a client-server architecture with separate frontend, backend and database layers.

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Axios API Service]
    C --> D[Express REST API]
    D --> E[Controllers and Business Logic]
    E --> F[Mongoose Models]
    F --> G[(MongoDB Atlas)]
    E --> H[Similarity Algorithm]
    E --> I[Analytics and Time Savings]
```

### Frontend Layer

The frontend provides the user interface and handles user interaction, forms, navigation, search results and analytics.

### Backend Layer

The backend processes API requests, validates inputs, performs business logic and communicates with the database.

### Database Layer

MongoDB stores error records, debugging attempts, solutions, recurrence information and timestamps.

## 7. Project Structure

```text
FixMemory/
|
|-- backend/
|   |-- config/
|   |   |-- db.js
|   |-- controllers/
|   |   |-- errorController.js
|   |-- models/
|   |   |-- ErrorRecord.js
|   |-- routes/
|   |   |-- errorRoutes.js
|   |-- tests/
|   |   |-- similarity.test.js
|   |-- utils/
|   |   |-- similarity.js
|   |-- .env.example
|   |-- package.json
|   |-- server.js
|
|-- frontend/
|   |-- public/
|   |-- src/
|   |   |-- assets/
|   |   |-- components/
|   |   |   |-- AnimatedOrb.jsx
|   |   |   |-- ErrorForm.jsx
|   |   |   |-- FullscreenMenu.jsx
|   |   |   |-- Sidebar.jsx
|   |   |   |-- StatCard.jsx
|   |   |-- pages/
|   |   |   |-- Analytics.jsx
|   |   |   |-- Dashboard.jsx
|   |   |   |-- DebuggingJourney.jsx
|   |   |   |-- ErrorVault.jsx
|   |   |   |-- LandingPage.jsx
|   |   |   |-- SmartSearch.jsx
|   |   |-- services/
|   |   |   |-- api.js
|   |   |-- App.jsx
|   |   |-- App.css
|   |   |-- Landing.css
|   |   |-- Workspace.css
|   |   |-- index.css
|   |   |-- main.jsx
|   |-- .env.example
|   |-- package.json
|
|-- docs/
|   |-- code0/
|   |-- screenshots/
|
|-- .gitignore
|-- README.md
```

## 8. Database Design

The main database model is ErrorRecord.

| Field | Description |
|-------|-------------|
| title | Name of the recorded error |
| errorMessage | Original error message |
| technology | Related programming technology |
| category | Type of technical error |
| rootCause | Reason behind the error |
| solution | Solution used to resolve the error |
| prevention | Steps to avoid similar errors |
| status | Resolved or Unresolved |
| attempts | List of debugging attempts |
| timeSpent | Original debugging time in minutes |
| recurrenceCount | Number of recorded recurrences |
| timeSaved | Total estimated minutes saved |
| createdAt | Record creation date |
| updatedAt | Last modification date |

Each debugging attempt contains:

- Description of the attempt.
- Result: Failed or Successful.
- Time spent in minutes.

## 9. Smart Search Algorithm

FixMemory uses Jaccard similarity to compare error messages.

The algorithm works through the following steps:

1. Convert the input text to lowercase.
2. Remove punctuation and special characters.
3. Split the text into individual words.
4. Remove words containing fewer than three characters.
5. Convert the words into unique sets.
6. Identify common words between both sets.
7. Calculate the similarity percentage.
8. Return relevant resolved errors in descending similarity order.

### Formula

Similarity = (Common Unique Words / Total Unique Words) x 100

### Example

Error 1:

```text
MongoDB connection failed
```

Error 2:

```text
MongoDB connection timeout
```

Common words:

```text
mongodb, connection
```

Total unique words:

```text
mongodb, connection, failed, timeout
```

Similarity:

```text
(2 / 4) x 100 = 50%
```

The application compares the search query against both the error title and error message and uses the higher similarity score.

Only resolved errors are recommended because they contain previously recorded solutions.

This is a lightweight keyword-based algorithm and does not require a paid AI API or external language model.

## 10. Time Savings Calculation

FixMemory estimates the time saved when a developer reuses an existing solution.

```text
Time Saved = Maximum(0, Original Debugging Time - Reuse Time)
```

Example:

| Activity | Time |
|----------|------|
| Original debugging time | 30 minutes |
| Time taken using saved solution | 5 minutes |
| Estimated time saved | 25 minutes |

The estimated time saved is accumulated whenever a recurrence is recorded.

The values depend on the time entered by the user and are not automatically measured.

## 11. REST API Endpoints

Base URL:

```text
http://localhost:5000/api
```

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /health | Check API availability |
| GET | /errors | Retrieve all error records |
| POST | /errors | Create a new error record |
| PUT | /errors/:id | Update an error record |
| DELETE | /errors/:id | Delete an error record |
| GET | /errors/search?q=query | Search similar resolved errors |
| GET | /errors/stats | Retrieve dashboard statistics |
| POST | /errors/:id/attempts | Add a debugging attempt |
| POST | /errors/:id/recurrence | Record a repeated error |

## 12. Installation and Setup

### Prerequisites

- Node.js and npm
- Git
- MongoDB Atlas account or compatible MongoDB database
- VS Code or another code editor

The project was developed using Node.js 24.

### Step 1: Clone the Repository

```bash
git clone https://github.com/sunig0805/FixMemory.git
cd FixMemory
```

### Step 2: Backend Setup

```bash
cd backend
npm install
```

Create a file named `.env` inside the backend folder using `.env.example` as a reference.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
FRONTEND_URL=http://localhost:5173
```

Replace the MongoDB connection string with your own valid database credentials.

For MongoDB Atlas, configure a database user and allow access from your current IP address.

Start the backend:

```bash
npm run dev
```

Expected output:

```text
MongoDB connected successfully
Server running on port 5000
```

Backend URL:

http://localhost:5000

### Step 3: Frontend Setup

Open another terminal.

```bash
cd FixMemory/frontend
npm install
```

Create a `.env` file using the frontend `.env.example` as a reference.

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

http://localhost:5173

Keep both the frontend and backend servers running while using the application.

## 13. Application Screenshots

### Landing Page

![Landing Page](docs/screenshots/Homepage1.png)

### Landing Page Features

![Landing Features](docs/screenshots/Homepage2.png)

### Landing Page Additional Section

![Landing Additional Section](docs/screenshots/Homepage3.png)

### Interactive Navigation Menu

![Navigation Menu](docs/screenshots/menu.png)

### Dashboard

![Dashboard](docs/screenshots/Dashboard%20with%20records.png)

### Dashboard Statistics

![Dashboard Statistics](docs/screenshots/Dashboard2.png)

### Dashboard Additional View

![Dashboard Additional View](docs/screenshots/Dashboard3.png)

### Error Vault

![Error Vault](docs/screenshots/Error%20Vault.png)

### Capture Error Form

![Capture Error Form](docs/screenshots/Capture%20Error%20form.png)

### Smart Search

![Smart Search](docs/screenshots/Smart%20Search%20results.png)

### Debugging Journey

![Debugging Journey](docs/screenshots/Debugging%20Journey.png)

### Debugging Journey Timeline

![Debugging Timeline](docs/screenshots/Debugging%20Journey2.png)

### Learning Analytics

![Learning Analytics](docs/screenshots/Learning%20Analytics.png)

## 14. Testing and Validation

### Backend Unit Testing

The Node.js built-in test runner was used to test the similarity algorithm.

Run the tests:

```bash
cd backend
npm test
```

The following scenarios were tested:

| Test Case | Result |
|-----------|--------|
| Identical error messages | Passed |
| Partially matching messages | Passed |
| Unrelated error messages | Passed |
| One empty input | Passed |
| Both inputs empty | Passed |
| Case-insensitive comparison | Passed |
| Punctuation handling | Passed |
| Different word order | Passed |
| Invalid input handling | Passed |
| Duplicate words | Passed |
| Symmetric comparison | Passed |
| Single common word | Passed |

### Final Backend Test Results

```text
Total Tests: 12
Passed: 12
Failed: 0
Skipped: 0
Duration: 182.127 ms
```

### Frontend Code Quality

ESLint was used to identify frontend code quality issues.

```bash
cd frontend
npm run lint
```

Result:

```text
Errors: 0
Warnings: 0
```

### Production Build

```bash
npm run build
```

Result:

```text
Build: Successful
Modules transformed: 2737
Build duration: 818 ms
```

### Functional Verification Checklist

The following checklist can be used to verify application functionality:

- Create and update error records.
- Delete unwanted error records.
- Search and filter stored errors.
- Find similar resolved errors.
- Copy previously saved solutions.
- Record successful and failed debugging attempts.
- Record error recurrences.
- Calculate estimated time savings.
- View dashboard and analytics statistics.
- Verify data persistence after refreshing.
- Check invalid and empty input handling.
- Switch between light and dark themes.

The automated tests currently focus on the similarity algorithm. Full automated API integration and browser end-to-end testing are future improvements.

## 15. Code0-Assisted Development

Code0 was used as an AI-assisted development and review tool during the implementation of FixMemory.

The suggestions provided by Code0 were reviewed independently before implementation. Not every suggestion was accepted because some suggestions did not match the intended application requirements.

### Code0 Activity Summary

| Activity | Purpose | Outcome |
|----------|---------|---------|
| Activity 1 | Backend validation and error handling | Improved request validation |
| Activity 2 | Similarity algorithm and unit testing | Improved input handling and added tests |
| Activity 3 | Frontend validation and accessibility | Improved form validation and accessibility |
| Activity 4 | Final integration and security review | Improved configuration and defensive checks |

### Activity 1 – Backend Validation and Error Handling

Code0 was used to review backend controllers and identify potential validation and error-handling issues.

The suggestions were independently evaluated against the application requirements.

Accepted improvements included:

- Required field validation.
- Debugging attempt validation.
- Positive recurrence time validation.
- Improved update validation order.

Some suggestions were rejected because they did not match the intended business logic, including limiting cumulative time savings and recommending unresolved errors.

**Detailed Documentation:**

[View Activity 1](docs/code0/activity-1.md)

**Code0 Interaction Screenshots:**

![Code0 Activity 1](docs/code0/activity-1.png)

![Code0 Activity 1 Continued](docs/code0/activity-1a.png)

### Activity 2 – Similarity Algorithm and Unit Testing

Code0 was used to review the keyword similarity algorithm and suggest unit testing scenarios.

The expected similarity percentages were independently calculated and verified using the Jaccard similarity formula.

Some suggested expected values were incorrect and were corrected before implementing the tests.

Improvements included:

- Handling invalid input types.
- Handling empty strings.
- Testing duplicate words.
- Testing case-insensitive comparisons.
- Testing punctuation handling.
- Adding twelve unit tests.

All twelve unit tests passed.

**Detailed Documentation:**

[View Activity 2](docs/code0/activity-2.md)

**Code0 Interaction Screenshots:**

![Code0 Activity 2](docs/code0/activity-2.png)

![Code0 Activity 2 Continued](docs/code0/activity-2a.png)

### Activity 3 – Frontend Validation and Accessibility

Code0 was used to review frontend components and identify possible improvements in form validation and accessibility.

Accepted improvements included:

- Explicit validation of required fields.
- Numeric input validation.
- Validation of resolved error solutions.
- Accessibility improvements for category filter buttons.

Suggestions that unnecessarily made optional fields mandatory were not accepted.

The frontend was checked using ESLint and the production build command.

**Detailed Documentation:**

[View Activity 3](docs/code0/activity-3.md)

**Code0 Interaction Screenshots:**

![Code0 Activity 3](docs/code0/activity-3.png)

![Code0 Activity 3 Continued](docs/code0/activity-3a.png)

### Activity 4 – Final Integration and Security Review

Code0 was used to perform a final review of backend and frontend integration, configuration and error handling.

Accepted improvements included:

- Environment-based CORS configuration.
- Backend environment configuration examples.
- Defensive checks before performing selected operations.
- Improved server error handling.

Suggestions that incorrectly identified existing functionality as missing were not accepted.

After the improvements, backend unit tests, frontend linting and the production build were executed successfully.

**Detailed Documentation:**

[View Activity 4](docs/code0/activity-4.md)

### Responsible AI Usage

Code0 was used for assistance, review and improvement rather than blindly accepting generated suggestions.

The suggestions were evaluated using:

- Application requirements.
- Manual calculations.
- Source code inspection.
- Unit testing.
- Frontend linting.
- Production build verification.

Other AI assistance was also used during development for planning, implementation guidance, troubleshooting and documentation.

## 16. Challenges Faced and Solutions

### MongoDB Atlas DNS Connection Error

Problem:

```text
querySrv ECONNREFUSED
```

The backend was unable to establish a MongoDB Atlas connection using the configured DNS resolver.

Solution:

The DNS configuration was updated using the Node.js DNS module. The database connection was retried after updating the configuration.

### MongoDB Authentication Error

Problem:

```text
bad auth : authentication failed
```

Solution:

The database user credentials and connection string were corrected. The MongoDB connection was successfully established afterward.

### Frontend CSS Import Error

Problem:

The Vite application could not resolve the Landing.css import.

Solution:

The stylesheet was placed in the correct source directory and the relative import path was verified.

### React ESLint Issue

Problem:

ESLint reported an issue related to updating React state inside an effect.

Solution:

The initial data-loading logic was updated to use asynchronous API requests and appropriate cleanup handling.

The final ESLint check passed without errors or warnings.

### AI Suggestion Verification

Problem:

Some AI-generated recommendations did not match the intended application logic or contained incorrect expected similarity scores.

Solution:

The recommendations were independently reviewed, manually calculated where required and verified through testing.

## 17. Security and Error Handling

The following practices were implemented:

- Database credentials are stored in environment variables.
- Actual environment files are excluded from GitHub.
- Example environment files are provided for configuration.
- CORS is configured using the frontend URL.
- Required fields are validated.
- Invalid numeric values are rejected.
- Invalid database identifiers are handled.
- Missing records return appropriate error responses.
- Unexpected server errors return controlled responses.
- Resolved records require a solution.
- User inputs are validated before important operations.

The current version is designed as a single-user development application and does not include authentication or user authorization.

## 18. Limitations

- Smart Search uses keyword similarity rather than semantic AI search.
- Search results depend on previously stored error records.
- Time savings depend on user-entered values.
- Learning recommendations are rule-based.
- User authentication is not implemented.
- Automated testing currently focuses on the similarity algorithm.
- The application is configured for local execution.
- Production deployment and multi-user access controls are not included.

## 19. Future Enhancements

- User authentication and authorization.
- Individual developer accounts.
- Team-based debugging knowledge sharing.
- Semantic search using text embeddings.
- GitHub issue integration.
- Automatic error log capture.
- VS Code extension integration.
- Export debugging reports.
- Advanced learning recommendations.
- Automated API integration testing.
- Browser end-to-end testing.
- Cloud deployment.

## 20. Skills Demonstrated

- Full-stack MERN development.
- REST API design and implementation.
- MongoDB database modeling.
- React component-based development.
- Responsive user interface design.
- JavaScript programming.
- Algorithm implementation.
- Input validation and error handling.
- Software debugging and troubleshooting.
- Unit testing.
- Git and GitHub version control.
- Technical documentation.
- Responsible AI-assisted development.

## 21. Developer Information

**Developer:** Sunidhi Gudapati

**Academic Level:** B.Tech Fourth-Year Student

**Project:** Frigga Cloud Software Developer Internship Practical Challenge

**GitHub Repository:**

https://github.com/sunig0805/FixMemory

## 22. Conclusion

FixMemory provides a practical approach to storing and reusing debugging knowledge.

The application combines error management, keyword-based similarity search, debugging history and learning analytics in a single platform.

Through this project, I gained practical experience in full-stack MERN development, database integration, API development, frontend design, testing, troubleshooting and responsible AI-assisted development.

FixMemory aims to help developers reduce repeated debugging effort and improve their understanding of recurring technical problems.

---

**FixMemory – Debug once. Remember forever. Improve continuously.**
