-- Usuarios
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Páginas
CREATE TABLE pages (
    id SERIAL PRIMARY KEY,
    page_number INT NOT NULL,
    content TEXT DEFAULT '',
    last_edited TIMESTAMP DEFAULT NOW()
);

-- Control de tiempo (5 min por letra)
CREATE TABLE user_timers (
    user_id INT REFERENCES users(id),
    page_id INT REFERENCES pages(id),
    last_edit TIMESTAMP DEFAULT NOW(),
    PRIMARY KEY(user_id, page_id)
);
