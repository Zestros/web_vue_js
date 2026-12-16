
CREATE TABLE IF NOT EXISTS notes (
    id CHAR(36) CHARACTER SET ascii PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    content TEXT NOT NULL,
    category VARCHAR(100) NOT NULL DEFAULT '',
    priority ENUM('low', 'medium', 'high') NOT NULL,
    important BOOLEAN NOT NULL DEFAULT FALSE,
    created_at DATETIME(3) NOT NULL,
    INDEX notes_by_creation (created_at, id)
) CHARACTER SET utf8mb4;
