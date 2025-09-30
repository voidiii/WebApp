import sqlite3

DATABASE = 'social_app.db'

def migrate():
    conn = sqlite3.connect(DATABASE)
    cursor = conn.cursor()

    # Check if is_read column exists
    cursor.execute("PRAGMA table_info(messages)")
    columns = [column[1] for column in cursor.fetchall()]

    if 'is_read' not in columns:
        print("Adding is_read column to messages table...")
        cursor.execute('ALTER TABLE messages ADD COLUMN is_read BOOLEAN DEFAULT 0')
        conn.commit()
        print("Migration completed successfully!")
    else:
        print("Column is_read already exists. No migration needed.")

    conn.close()

if __name__ == '__main__':
    migrate()