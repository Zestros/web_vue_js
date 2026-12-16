<script setup>
import NoteContent from './NoteContent.vue';

defineProps({
    busy: Boolean,
    note: {
        type: Object,
        required: true
    }
});

const emit = defineEmits(['edit', 'delete']);
</script>

<template>
    <article class="card h-100 shadow-sm">
        <div class="card-body d-flex flex-column">
            <NoteContent :note="note" />

            <div class="d-flex flex-wrap gap-2 mt-auto pt-3">
                <button type="button" class="btn btn-outline-primary btn-sm" :disabled="busy" @click="emit('edit')">
                    Редактировать
                </button>
                <button type="button" class="btn btn-outline-danger btn-sm" :disabled="busy" @click="emit('delete')">
                    Удалить
                </button>
            </div>
        </div>

        <footer class="card-footer text-secondary">
            <small>
                <time :datetime="note.createdAt">
                    {{ new Date(note.createdAt).toLocaleString('ru-RU') }}
                </time>
            </small>
        </footer>
    </article>
</template>
