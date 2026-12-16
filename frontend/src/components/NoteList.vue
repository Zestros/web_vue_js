<script setup>
import NoteCard from './NoteCard.vue';

defineProps({
    busy: Boolean,
    notes: {
        type: Array,
        required: true
    }
});

const emit = defineEmits(['edit', 'delete']);
</script>

<template>
    <section class="my-5">
        <h2 class="h3 mb-3">
            Список заметок
            <span class="badge text-bg-secondary">{{ notes.length }}</span>
        </h2>

        <div v-if="notes.length === 0" class="alert alert-info">
            У вас пока нет заметок.
        </div>

        <div v-else class="row g-3">
            <div
                v-for="note in notes"
                :key="note.id"
                class="col-12 col-md-6 col-lg-4"
            >
                <NoteCard
                    :note="note"
                    :busy="busy"
                    @edit="emit('edit', note)"
                    @delete="emit('delete', note.id)"
                />
            </div>
        </div>
    </section>
</template>
