import { randomUUID } from 'node:crypto';


const selectNotes = `
    SELECT id, title, content, category, priority, important, created_at AS createdAt
    FROM notes`;

function toNote(row) {

    return { ...row, important: Boolean(row.important) };
}

function fields(data) {
    return [data.title, data.content, data.category, data.priority, data.important];
}

export function notesController(pool) {
    async function list(req, res) {
        const [rows] = await pool.execute(selectNotes + ' ORDER BY created_at, id');
        res.json(rows.map(toNote));
    }

    async function create(req, res) {
        const id = randomUUID();
        const createdAt = new Date();
        const { title, content, category, priority, important } = req.body;

        await pool.execute(
            `INSERT INTO notes (title, content, category, priority, important, id, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [...fields(req.body), id, createdAt]
        );

        res.status(201).json({ id, title, content, category, priority, important, createdAt });
    }

    async function update(req, res) {
        const { id } = req.params;

        await pool.execute(
            `UPDATE notes SET title = ?, content = ?, category = ?, priority = ?, important = ?
             WHERE id = ?`,
            [...fields(req.body), id]
        );

        const [rows] = await pool.execute(selectNotes + ' WHERE id = ?', [id]);
        if (!rows.length) {
            return res.status(404).json({ error: 'Заметка не найдена. Обновите список.' });
        }

        res.json(toNote(rows[0]));
    }

    async function remove(req, res) {
        const [result] = await pool.execute('DELETE FROM notes WHERE id = ?', [req.params.id]);
        if (!result.affectedRows) {
            return res.status(404).json({ error: 'Заметка уже удалена. Обновите список.' });
        }

        res.status(204).end();
    }

    return { list, create, update, remove };
}
