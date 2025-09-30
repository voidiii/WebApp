import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function HomePage({ currentUser, onLogout }) {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [unreadMessages, setUnreadMessages] = useState({});

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    if (currentUser) {
      checkUnreadMessages();
      const interval = setInterval(() => {
        checkUnreadMessages();
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [currentUser]);

  const fetchUsers = async () => {
    const response = await fetch(`${API_URL}/users`);
    const data = await response.json();
    setUsers(data);
  };

  const checkUnreadMessages = async () => {
    if (!currentUser) return;
    const response = await fetch(`${API_URL}/messages/${currentUser.id}`);
    const data = await response.json();

    // Count unread messages from each user
    const unreadCounts = {};
    data.forEach(msg => {
      if (msg.receiver_id === currentUser.id && msg.is_read === 0) {
        const senderId = msg.sender_id;
        unreadCounts[senderId] = (unreadCounts[senderId] || 0) + 1;
      }
    });

    setUnreadMessages(unreadCounts);
  };

  const handleUserClick = (user) => {
    navigate(`/chat/${user.id}`);
  };

  return (
    <div className="home-page">
      <div className="home-header">
        <h1>Social App</h1>
        <div className="user-info">
          Logged in as: <strong>{currentUser.username}</strong>
          <button onClick={onLogout}>Logout</button>
        </div>
      </div>

      <div className="home-content">
        <h2>Users</h2>
        <div className="user-list">
          {users.filter(u => u.id !== currentUser.id).map(user => (
            <div
              key={user.id}
              className="user-card"
              onClick={() => handleUserClick(user)}
            >
              <div className="user-card-header">
                <h3>{user.username}</h3>
                {unreadMessages[user.id] && (
                  <span className="unread-badge">{unreadMessages[user.id]}</span>
                )}
              </div>
              <p>{user.bio || 'No bio yet'}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HomePage;