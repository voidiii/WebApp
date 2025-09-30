import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './HomePage';
import ChatPage from './ChatPage';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [newUsername, setNewUsername] = useState('');
  const [newBio, setNewBio] = useState('');
  const [view, setView] = useState('login');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const response = await fetch(`${API_URL}/users`);
    const data = await response.json();
    setUsers(data);
  };

  const createUser = async () => {
    if (!newUsername) return;
    const response = await fetch(`${API_URL}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: newUsername, bio: newBio })
    });
    const data = await response.json();
    if (response.ok) {
      setCurrentUser(data);
      setNewUsername('');
      setNewBio('');
      setView('home');
      fetchUsers();
    } else {
      alert(data.error);
    }
  };

  const loginUser = (user) => {
    setCurrentUser(user);
    setView('home');
  };

  const logoutUser = () => {
    setCurrentUser(null);
    setView('login');
  };

  if (view === 'login') {
    return (
      <div className="App">
        <div className="container">
          <h1>Social App</h1>
          <div className="login-section">
            <h2>Login as existing user</h2>
            <div className="user-list">
              {users.map(user => (
                <div key={user.id} className="user-card" onClick={() => loginUser(user)}>
                  <h3>{user.username}</h3>
                  <p>{user.bio || 'No bio yet'}</p>
                </div>
              ))}
            </div>
            <h2>Or create new user</h2>
            <input
              type="text"
              placeholder="Username"
              value={newUsername}
              onChange={(e) => setNewUsername(e.target.value)}
            />
            <textarea
              placeholder="Bio (optional)"
              value={newBio}
              onChange={(e) => setNewBio(e.target.value)}
            />
            <button onClick={createUser}>Create Account</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={<HomePage currentUser={currentUser} onLogout={logoutUser} />}
        />
        <Route
          path="/chat/:userId"
          element={<ChatPage currentUser={currentUser} />}
        />
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </Router>
  );
}

export default App;