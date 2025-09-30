import sqlite3

DATABASE = 'social_app.db'

def seed_database():
    conn = sqlite3.connect(DATABASE)
    cursor = conn.cursor()

    # Create test users
    test_users = [
        ('alice', 'Software engineer who loves hiking and photography. Always up for a coffee chat!'),
        ('bob', 'Graphic designer and digital artist. Creating cool stuff every day.'),
        ('charlie', 'Musician and music teacher. Jazz enthusiast. Let\'s jam!'),
        ('diana', 'Travel blogger exploring the world one city at a time. Currently in Tokyo!'),
        ('eve', 'Fitness coach and nutrition expert. Here to help you reach your goals!')
    ]

    added = 0
    for username, bio in test_users:
        try:
            cursor.execute('INSERT INTO users (username, bio) VALUES (?, ?)', (username, bio))
            print(f"  - Created user: {username}")
            added += 1
        except sqlite3.IntegrityError:
            print(f"  - User '{username}' already exists, skipping")

    conn.commit()
    print(f"\nSuccessfully added {added} new test users!")
    conn.close()

if __name__ == '__main__':
    seed_database()