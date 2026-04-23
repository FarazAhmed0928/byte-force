# Student Team Members Management Application

A full-stack web application for managing student team members.

## Tech Stack
- **Frontend:** React.js
- **Backend:** Node.js + Express
- **Database:** MongoDB (local)

## Installation

### Backend
```bash
cd backend
npm install
node server.js
```

### Frontend
```bash
cd frontend
npm install
npm start
```

> Make sure MongoDB is running on localhost:27017

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /members | Add a new member |
| GET | /members | Get all members |
| GET | /members/:id | Get single member by ID |
| GET | /api/members | Alias - get all members |
| GET | /api/members/:id | Alias - get single member by ID |
