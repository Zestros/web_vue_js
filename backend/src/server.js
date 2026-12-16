import { createApp } from './app.js';
import { pool } from './database.js';

const app = createApp(pool);
const server = app.listen(3000, '0.0.0.0', () => {
    console.log('API заметок запущен на порту 3000');
});

function stop() {
    server.close(() => pool.end());
}

process.once('SIGINT', stop);
process.once('SIGTERM', stop);
