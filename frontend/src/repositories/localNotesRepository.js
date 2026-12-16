import { priorities } from '../constants/priorities.js';

const key = 'notes';

function isNote(note) {
    return typeof note?.id === 'string' && note.id.length > 0 &&
        typeof note.title === 'string' && typeof note.content === 'string' &&
        typeof note.category === 'string' && typeof note.important === 'boolean' &&
        typeof note.priority === 'string' && Object.hasOwn(priorities, note.priority) &&
        typeof note.createdAt === 'string' && Number.isFinite(Date.parse(note.createdAt));
}

function getAll() {
    const raw = localStorage.getItem(key);
    if (raw === null) return [];


    const notes = JSON.parse(raw);
    if (!Array.isArray(notes) || !notes.every(isNote)) {
        throw new Error('В localStorage найден неверный формат заметок. Проверьте ключ notes.');
    }
    return notes;
}

function save(notes) {
    localStorage.setItem(key, JSON.stringify(notes));
}

function create(draft) {
    const notes = getAll();
    const note = {
        ...draft,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString()
    };

    notes.push(note);
    save(notes);
    return note;
}

function update(draft) {
    const notes = getAll();
    const index = notes.findIndex(note => note.id === draft.id);
    if (index === -1) throw new Error('Заметка не найдена. Обновите список.');

    notes[index] = { ...draft, createdAt: notes[index].createdAt };
    save(notes);
    return notes[index];
}

function remove(id) {
    save(getAll().filter(note => note.id !== id));
}

export const localNotesRepository = { getAll, create, update, remove };
