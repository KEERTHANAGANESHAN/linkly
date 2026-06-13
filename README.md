# Linkly - URL Shortener with Analytics

Linkly is a full-stack URL Shortener application that allows users to create short links, manage them through a secure dashboard, and track detailed analytics such as click counts, browser usage, device statistics, and visit history.

## Live Demo

Demo Video: https://youtu.be/W8WgtcBCkH0

## Features

### Authentication

* User Signup and Login
* JWT-based Authentication
* Protected Dashboard Routes
* User-specific URL Management

### URL Shortening

* Generate Unique Short URLs
* Custom Alias Support
* URL Validation
* Server-side Redirect Handling (HTTP 302)
* Optional Expiry Date for Links

### Dashboard

* Create New Short URLs
* View All Created URLs
* Copy Short URLs
* Delete URLs
* Search URLs
* QR Code Generation

### Analytics

* Total Click Count
* Recent Visit History
* Browser Analytics
* Device Analytics
* Click Trend Charts
* Traffic Logs with Timestamp and IP Address

### UI Features

* Responsive Design
* Modern Dashboard Interface
* Loading States
* Error Handling
* Form Validation

## Tech Stack

### Frontend

* React.js
* Vite
* Tailwind CSS
* React Router DOM
* Axios
* Recharts
* QRCode

### Backend

* Node.js
* Express.js
* JWT Authentication
* bcryptjs
* express-rate-limit
* cors

### Database

* MongoDB Atlas
* Mongoose

## Project Structure

```text
hackathon/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

## Database Collections

### Users

* name
* email
* password (hashed)
* createdAt

### URLs

* userId
* originalUrl
* shortCode
* customAlias
* clickCount
* expiryDate
* createdAt

### Visits

* urlId
* timestamp
* browser
* device
* ipAddress

## API Endpoints

### Authentication

| Method | Endpoint         |
| ------ | ---------------- |
| POST   | /api/auth/signup |
| POST   | /api/auth/login  |
| GET    | /api/auth/me     |

### URLs

| Method | Endpoint      |
| ------ | ------------- |
| POST   | /api/urls     |
| GET    | /api/urls     |
| DELETE | /api/urls/:id |

### Analytics

| Method | Endpoint                    |
| ------ | --------------------------- |
| GET    | /api/urls/:id/analytics     |
| GET    | /api/urls/analytics/overall |

### Redirect

| Method | Endpoint    |
| ------ | ----------- |
| GET    | /:shortCode |

## Environment Variables

Create a `.env` file inside the backend folder:

```env
PORT=5000
NODE_ENV=development

MONGODB_URI=your_mongodb_atlas_connection_string

JWT_SECRET=your_secret_key
JWT_EXPIRE=30d
```
## Installation & Setup

### Clone Repository

```bash
git clone <repository-url>
cd hackathon
```

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:3000
```
## Testing the Application

1. Register a new account.
2. Login using your credentials.
3. Create a shortened URL.
4. Copy and open the generated short URL.
5. Verify redirection to the original URL.
6. Open Analytics to view:

   * Click Count
   * Browser Statistics
   * Device Statistics
   * Visit History
7. Generate and download QR Codes.
8. Delete URLs from the dashboard.

## Assumptions

* MongoDB Atlas is used as the primary database.
* Short codes are unique.
* Redirects use HTTP 302 status codes to ensure analytics tracking.
* Browser and device information are extracted from User-Agent headers.
* Analytics data is stored in MongoDB for future reporting.

## Future Enhancements

* Geolocation Analytics
* Public Statistics Page
* Custom Domains
* Bulk URL Shortening via CSV
* URL Editing
* Team Collaboration Features
* Advanced Reporting Dashboard

## AI-Assisted Development Process

This project was developed using an AI-assisted workflow. AI tools were used to help generate boilerplate code, architecture planning, API structures, and frontend components. All generated code was reviewed, tested, and integrated manually to ensure correctness and functionality.

## Author

Keerthana G


This project is a part of a hackathon run by https://katomaran.com
