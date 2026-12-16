import { ref } from 'vue';
import { repository } from '../repositories/index.js';

export function useNotes() {
    const notes = ref([]);
    const ready = ref(false);
    const busy = ref(false);
    const error = ref('');


    async function run(operation) {
        if (busy.value) return false;
        busy.value = true;
        error.value = '';

        try {
            if (!repository) throw new Error('Укажите local или api в VITE_STORAGE_MODE.');
            await operation();
            return true;
        } catch (err) {
            if (err.name === 'QuotaExceededError') {
                error.value = 'В хранилище браузера не хватает места.';
            } else if (err.name === 'SecurityError') {
                error.value = 'Браузер заблокировал доступ к localStorage.';
            } else if (err instanceof SyntaxError) {
                error.value = 'Не удалось прочитать JSON в localStorage. Проверьте ключ notes.';
            } else {
                error.value = err.message;
            }
            return false;
        } finally {
            busy.value = false;
        }
    }

    function loadNotes() {
        return run(async () => {
            notes.value = await repository.getAll();
            ready.value = true;
        });
    }

    function addNote(draft) {
        return run(async () => {
            const saved = await repository.create(draft);
            notes.value.push(saved);
        });
    }

    function updateNote(draft) {
        return run(async () => {
            const saved = await repository.update(draft);
            const index = notes.value.findIndex(note => note.id === saved.id);
            if (index !== -1) notes.value[index] = saved;
        });
    }

    function deleteNote(id) {
        return run(async () => {
            await repository.remove(id);
            notes.value = notes.value.filter(note => note.id !== id);
        });
    }

    return { notes, ready, busy, error, loadNotes, addNote, updateNote, deleteNote };
}
