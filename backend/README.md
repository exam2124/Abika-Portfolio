# Abika J Portfolio Backend

This is the backend API for Abika J's portfolio website, built with Node.js, Express.js, and MongoDB.

## Features

- Contact form message storage
- MongoDB database integration
- Input validation and sanitization
- Rate limiting for security
- CORS configuration
- Error handling middleware

## API Endpoints

### GET /
Returns API status information.

### POST /api/contact
Saves a contact message to the database.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Your message here"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Message sent successfully!",
  "data": {
    "id": "message_id",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2023-12-01T10:00:00.000Z"
  }
}
```

### GET /api/contact
Retrieves all contact messages (admin endpoint).

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

3. Update the `.env` file with your MongoDB URI and other configurations.

4. Start the server:
```bash
# Development mode with nodemon
npm run dev

# Production mode
npm start
```

## Environment Variables

- `MONGODB_URI`: MongoDB connection string
- `PORT`: Server port (default: 5000)
- `FRONTEND_URL`: Frontend URL for CORS (default: http://localhost:3000)
- `NODE_ENV`: Environment (development/production)

## Database Schema

### ContactMessage
```javascript
{
  name: String (required, max 100 chars),
  email: String (required, valid email format),
  message: String (required, max 2000 chars),
  createdAt: Date (default: current date),
  timestamps: true
}
```

## Security Features

- Helmet.js for security headers
- Rate limiting (100 requests per 15 minutes)
- Input validation and sanitization
- CORS configuration
- Error handling middleware

## Deployment

This backend can be deployed to various platforms:
- Heroku
- Vercel
- AWS
- DigitalOcean
- Any Node.js hosting service

Make sure to set the environment variables in your production environment.
