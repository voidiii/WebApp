import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './ChatPage.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function ChatPage({ currentUser }) {
  const navigate = useNavigate();
  const { userId } = useParams();
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [messageContent, setMessageContent] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (userId) {
      fetchUserById(userId);
    }
  }, [userId]);

  useEffect(() => {
    if (currentUser && selectedUser) {
      fetchMessages();
      markAsRead(selectedUser.id);

      // Poll for new messages every 2 seconds
      const interval = setInterval(() => {
        fetchMessages();
        markAsRead(selectedUser.id);
      }, 2000);

      return () => clearInterval(interval);
    }
  }, [currentUser, selectedUser]);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchUserById = async (id) => {
    const response = await fetch(`${API_URL}/users`);
    const data = await response.json();
    const user = data.find(u => u.id === parseInt(id));
    setSelectedUser(user);
  };

  const fetchMessages = async () => {
    if (!currentUser || !selectedUser) return;
    const response = await fetch(`${API_URL}/messages/${currentUser.id}`);
    const data = await response.json();
    const filtered = data.filter(
      msg =>
        (msg.sender_id === currentUser.id && msg.receiver_id === selectedUser.id) ||
        (msg.sender_id === selectedUser.id && msg.receiver_id === currentUser.id)
    );
    setMessages(filtered.reverse());
  };

  const markAsRead = async (userId) => {
    if (!currentUser || !userId) return;
    await fetch(`${API_URL}/messages/mark-read`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_id: currentUser.id,
        other_user_id: userId
      })
    });
  };

  const sendMessage = async () => {
    if (!messageContent || !selectedUser) return;
    await fetch(`${API_URL}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender_id: currentUser.id,
        receiver_id: selectedUser.id,
        content: messageContent
      })
    });
    setMessageContent('');
    fetchMessages();
  };

  if (!selectedUser) {
    return <div className="chat-page-loading">Loading...</div>;
  }

  return (
    <div className="chat-page">
      <div className="chat-page-header">
        <button className="back-button" onClick={() => navigate('/')}>
          ← Back
        </button>
        <h2>Chat with {selectedUser.username}</h2>
      </div>

      <div className="chat-messages">
        {messages.length === 0 ? (
          <p className="no-messages">No messages yet. Start the conversation!</p>
        ) : (
          <>
            {messages.map((msg, index) => {
              // Check if we should show timestamp (different day or first message or >10 min gap)
              const showTimestamp = index === 0 ||
                (index > 0 &&
                  (new Date(msg.created_at).getTime() - new Date(messages[index - 1].created_at).getTime()) > 600000);

              return (
                <React.Fragment key={msg.id}>
                  {showTimestamp && (
                    <div className="message-timestamp">
                      {new Date(msg.created_at).toLocaleString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: 'numeric',
                        minute: '2-digit'
                      })}
                    </div>
                  )}
                  <div
                    className={`message ${msg.sender_id === currentUser.id ? 'sent' : 'received'}`}
                  >
                    <div className="message-content">{msg.content}</div>
                  </div>
                </React.Fragment>
              );
            })}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      <div className="chat-message-input">
        <textarea
          placeholder="iMessage"
          value={messageContent}
          onChange={(e) => setMessageContent(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
        />
        <button onClick={sendMessage} disabled={!messageContent.trim()}>↑</button>
      </div>
    </div>
  );
}

export default ChatPage;