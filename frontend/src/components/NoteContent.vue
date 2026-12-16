<script setup>
import { priorities } from '../constants/priorities.js';

defineProps({
    note: {
        type: Object,
        required: true
    }
});
</script>

<template>
    <h3 class="card-title h5">{{ note.title }}</h3>
    <p class="card-text note-content">{{ note.content }}</p>

    <div class="d-flex gap-2 flex-wrap">
        <span v-if="note.category" class="badge text-bg-primary">
            {{ note.category }}
        </span>

        <span class="badge" :class="priorities[note.priority].color">
            {{ priorities[note.priority].label }}
        </span>

        <span v-if="note.important" class="badge text-bg-dark">
            Важная заметка
        </span>
    </div>
</template>

<style scoped>
.note-content {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
}
</style>
