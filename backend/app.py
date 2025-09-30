from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
from datetime import datetime
import os

app = Flask(__name__)
CORS(app)

DATABASE = 'social_app.db'

def get_db():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    conn.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            bio TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.execute('''
        CREATE TABLE IF NOT EXISTS messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            sender_id INTEGER NOT NULL,
            receiver_id INTEGER NOT NULL,
            content TEXT NOT NULL,
            is_read BOOLEAN DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (sender_id) REFERENCES users (id),
            FOREIGN KEY (receiver_id) REFERENCES users (id)
        )
    ''')
    conn.commit()
    conn.close()

# User endpoints
@app.route('/api/users', methods=['GET'])
def get_users():
    conn = get_db()
    users = conn.execute('SELECT id, username, bio, created_at FROM users').fetchall()
    conn.close()
    return jsonify([dict(user) for user in users])

@app.route('/api/users', methods=['POST'])
def create_user():
    data = request.json
    username = data.get('username')
    bio = data.get('bio', '')

    if not username:
        return jsonify({'error': 'Username is required'}), 400

    try:
        conn = get_db()
        cursor = conn.execute('INSERT INTO users (username, bio) VALUES (?, ?)', (username, bio))
        conn.commit()
        user_id = cursor.lastrowid
        conn.close()
        return jsonify({'id': user_id, 'username': username, 'bio': bio}), 201
    except sqlite3.IntegrityError:
        return jsonify({'error': 'Username already exists'}), 400

@app.route('/api/users/<int:user_id>', methods=['GET'])
def get_user(user_id):
    conn = get_db()
    user = conn.execute('SELECT id, username, bio, created_at FROM users WHERE id = ?', (user_id,)).fetchone()
    conn.close()

    if user:
        return jsonify(dict(user))
    return jsonify({'error': 'User not found'}), 404

# Message endpoints
@app.route('/api/messages', methods=['POST'])
def send_message():
    data = request.json
    sender_id = data.get('sender_id')
    receiver_id = data.get('receiver_id')
    content = data.get('content')

    if not all([sender_id, receiver_id, content]):
        return jsonify({'error': 'sender_id, receiver_id, and content are required'}), 400

    conn = get_db()
    cursor = conn.execute(
        'INSERT INTO messages (sender_id, receiver_id, content) VALUES (?, ?, ?)',
        (sender_id, receiver_id, content)
    )
    conn.commit()
    message_id = cursor.lastrowid
    conn.close()

    return jsonify({
        'id': message_id,
        'sender_id': sender_id,
        'receiver_id': receiver_id,
        'content': content
    }), 201

@app.route('/api/messages/<int:user_id>', methods=['GET'])
def get_messages(user_id):
    conn = get_db()
    messages = conn.execute('''
        SELECT m.id, m.sender_id, m.receiver_id, m.content, m.created_at, m.is_read,
               u.username as sender_username
        FROM messages m
        JOIN users u ON m.sender_id = u.id
        WHERE m.receiver_id = ? OR m.sender_id = ?
        ORDER BY m.created_at DESC
    ''', (user_id, user_id)).fetchall()
    conn.close()

    return jsonify([dict(msg) for msg in messages])

@app.route('/api/messages/mark-read', methods=['POST'])
def mark_messages_read():
    data = request.json
    user_id = data.get('user_id')
    other_user_id = data.get('other_user_id')

    if not all([user_id, other_user_id]):
        return jsonify({'error': 'user_id and other_user_id are required'}), 400

    conn = get_db()
    # Mark all messages from other_user to current user as read
    conn.execute('''
        UPDATE messages
        SET is_read = 1
        WHERE receiver_id = ? AND sender_id = ? AND is_read = 0
    ''', (user_id, other_user_id))
    conn.commit()
    conn.close()

    return jsonify({'success': True})

@app.route('/api/conversations/<int:user_id>', methods=['GET'])
def get_conversations(user_id):
    conn = get_db()
    conversations = conn.execute('''
        SELECT DISTINCT
            CASE
                WHEN m.sender_id = ? THEN m.receiver_id
                ELSE m.sender_id
            END as other_user_id,
            u.username as other_username
        FROM messages m
        JOIN users u ON (
            CASE
                WHEN m.sender_id = ? THEN m.receiver_id = u.id
                ELSE m.sender_id = u.id
            END
        )
        WHERE m.sender_id = ? OR m.receiver_id = ?
    ''', (user_id, user_id, user_id, user_id)).fetchall()
    conn.close()

    return jsonify([dict(conv) for conv in conversations])

if __name__ == '__main__':
    init_db()
    app.run(debug=True, host='0.0.0.0', port=5000)