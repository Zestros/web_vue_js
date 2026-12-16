import express from 'express';
import { notesRouter } from './routes/notes.js';

export function createApp(pool) {
    const app = express();
    app.disable('x-powered-by');
    app.use(express.json({ limit: '100kb' }));
    app.use('/api/notes', notesRouter(pool));

    app.use((req, res) => {
        res.status(404).json({ error: 'Адрес не найден.' });
    });

    app.use((err, req, res, next) => {
        if (err.status === 400 || err.status === 413) {
            return res.status(err.status).json({ error: 'Проверьте размер и формат JSON.' });
        }

        console.error('Ошибка обработки запроса:', err.code || err.message);
        res.status(500).json({ error: 'Не удалось выполнить операцию с базой данных.' });
    });

    return app;
}
