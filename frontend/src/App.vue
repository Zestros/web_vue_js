<script setup>
import { onMounted, ref, watch } from 'vue';
import NoteForm from './components/NoteForm.vue';
import NoteList from './components/NoteList.vue';
import { useNotes } from './composables/useNotes.js';
import { storageMode } from './repositories/index.js';

const { notes, ready, busy, error, loadNotes, addNote, deleteNote, updateNote } = useNotes();
const editingNote = ref(null);
const formVersion = ref(0);
const errorBox = ref(null);

onMounted(loadNotes);


watch(error, message => {
    if (message) errorBox.value?.focus();
}, { flush: 'post' });

function startEditing(note) {
    editingNote.value = note;
}

function finishEditing() {
    editingNote.value = null;
}

async function createNote(draft) {

    if (await addNote(draft)) formVersion.value++;
}

async function saveChanges(note) {
    if (await updateNote(note)) finishEditing();
}

async function confirmDelete(id) {
    if (!window.confirm("Вы действительно хотите удалить заметку?")) return;

    if (await deleteNote(id) && editingNote.value?.id === id) {
        finishEditing();
    }
}
</script>

<template>
    <main class="container mt-5" :aria-busy="busy">
        <header class="d-flex align-items-center flex-wrap gap-3 mb-4">
            <h1 class="fw-bold mb-0">Мои заметки</h1>
            <button type="button" class="btn btn-outline-secondary btn-sm ms-auto"
                    :disabled="busy" @click="loadNotes">
                {{ busy ? 'Подождите…' : 'Обновить список' }}
            </button>
        </header>

        <div v-if="error" ref="errorBox" class="alert alert-danger" role="alert" tabindex="-1">
            {{ error }}
        </div>

        <template v-if="ready">
            <NoteForm
                :key="editingNote?.id ?? formVersion"
                :editing-note="editingNote"
                :busy="busy"
                @create="createNote"
                @update="saveChanges"
                @cancel="finishEditing"
            />
            <NoteList
                :notes="notes"
                :busy="busy"
                @edit="startEditing"
                @delete="confirmDelete"
            />
        </template>
    </main>
</template>
