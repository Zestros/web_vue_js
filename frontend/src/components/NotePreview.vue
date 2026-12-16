<script setup>
import NoteContent from './NoteContent.vue';

defineProps({
    note: {
        type: Object,
        required: true
    }
});
</script>

<template>
    <section class="card mt-4 shadow-sm">
        <div class="card-body">
            <h2 class="h4">Предварительный просмотр</h2>
            <hr>
            <NoteContent :note="note" />
        </div>
    </section>
</template>
