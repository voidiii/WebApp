# Social App

A minimal social web app where users can post about themselves and send direct messages.

## Tech Stack
- **Frontend**: React
- **Backend**: Python Flask
- **Database**: SQLite

## Features
- User profiles with username and bio
- View all users
- Direct messaging between users
- Real-time conversation view

## Setup Instructions

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd social-app/backend
   ```

2. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Run the Flask server:
   ```bash
   python app.py
   ```
   The backend will run on `http://localhost:5000`

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd social-app/frontend
   ```

2. Install Node dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```
   The frontend will run on `http://localhost:3000`

## Usage
1. Create a new user account or login as an existing user
2. Browse other users and their profiles in the sidebar
3. Click on a user to start a conversation
4. Send and receive direct messages

## API Endpoints
- `GET /api/users` - Get all users
- `POST /api/users` - Create a new user
- `GET /api/users/<id>` - Get a specific user
- `POST /api/messages` - Send a message
- `GET /api/messages/<user_id>` - Get messages for a user
- `GET /api/conversations/<user_id>` - Get all conversations for a user