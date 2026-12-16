import { Router } from 'express';
import { notesController } from '../controllers/notes.js';

export function notesRouter(pool) {
    const router = Router();
    const controller = notesController(pool);

    router.use((req, res, next) => {
        res.set('Cache-Control', 'no-store');
        next();
    });

    router.get('/', controller.list);
    router.post('/', validateNote, controller.create);
    router.put('/:id', validateNote, controller.update);
    router.delete('/:id', controller.remove);

    return router;
}

function validateNote(req, res, next) {
    const data = req.body;
    if (typeof data?.title !== 'string' || !data.title.trim() || data.title.length > 200) {
        return res.status(400).json({ error: 'Введите заголовок длиной от 1 до 200 символов.' });
    }

    if (typeof data.content !== 'string' || data.content.length > 10000 ||
        typeof data.category !== 'string' || data.category.length > 100 ||
        !['low', 'medium', 'high'].includes(data.priority) ||
        typeof data.important !== 'boolean') {
        return res.status(400).json({ error: 'Проверьте текст, категорию, приоритет и флаг важности.' });
    }

    data.title = data.title.trim();
    next();
}
