<script setup>
import { onMounted, reactive, ref } from 'vue';
import { categories } from '../constants/categories.js';
import { priorities } from '../constants/priorities.js';
import NotePreview from './NotePreview.vue';

const props = defineProps({
    busy: Boolean,
    editingNote: {
        type: Object,
        default: null
    }
});

const emit = defineEmits(['create', 'update', 'cancel']);
const titleInput = ref(null);

function createEmptyNote() {
    return {
        title: "",
        content: "",
        category: "",
        priority: "medium",
        important: false
    };
}


const draft = reactive(
    props.editingNote ? { ...props.editingNote } : createEmptyNote()
);

onMounted(() => {
    if (props.editingNote) {
        titleInput.value.focus();
    }
});

function resetForm() {
    Object.assign(draft, createEmptyNote());
}

function submitForm() {
    const title = draft.title.trim();
    if (!title) {
        return;
    }

    const data = { ...draft, title };
    if (props.editingNote) {
        emit('update', data);
    } else {
        emit('create', data);
    }
}
</script>

<template>
    <section class="card shadow-sm">
        <div class="card-body">
            <h2 class="h4 mb-3">
                {{ editingNote ? 'Редактирование заметки' : 'Новая заметка' }}
            </h2>

            <form @submit.prevent="submitForm">
                <fieldset :disabled="busy">
                    <div class="mb-3">
                        <label for="title" class="form-label">Заголовок</label>
                        <input
                            id="title"
                            ref="titleInput"
                            v-model="draft.title"
                            type="text"
                            class="form-control"
                            placeholder="Введите заголовок"
                            maxlength="200"
                            required
                        >
                    </div>

                    <div class="mb-3">
                        <label for="content" class="form-label">Содержание</label>
                        <textarea
                            id="content"
                            v-model="draft.content"
                            class="form-control"
                            rows="5"
                            maxlength="10000"
                            placeholder="Введите текст заметки"
                        ></textarea>
                        <div class="form-text text-end">
                            Символов: {{ draft.content.length }}
                        </div>
                    </div>

                    <div class="mb-3">
                        <label for="category" class="form-label">Категория</label>
                        <select id="category" v-model="draft.category" class="form-select">
                            <option value="">Без категории</option>
                            <option v-for="category in categories" :key="category" :value="category">
                                {{ category }}
                            </option>
                        </select>
                    </div>

                    <fieldset class="mb-3">
                        <legend class="form-label fs-6">Приоритет</legend>
                        <div
                            v-for="(priority, key) in priorities"
                            :key="key"
                            class="form-check form-check-inline"
                        >
                            <input
                                :id="key"
                                v-model="draft.priority"
                                type="radio"
                                name="priority"
                                class="form-check-input"
                                :value="key"
                            >
                            <label class="form-check-label" :for="key">
                                {{ priority.label }}
                            </label>
                        </div>
                    </fieldset>

                    <div class="form-check mb-3">
                        <input
                            id="important"
                            v-model="draft.important"
                            type="checkbox"
                            class="form-check-input"
                        >
                        <label for="important" class="form-check-label">Важная заметка</label>
                    </div>

                    <div class="d-flex gap-2 mt-4">
                        <button type="submit" class="btn btn-primary">
                            {{ editingNote ? 'Сохранить изменения' : 'Добавить заметку' }}
                        </button>
                        <button v-if="editingNote" type="button" class="btn btn-outline-secondary" @click="emit('cancel')">
                            Отмена
                        </button>
                        <button v-else type="button" class="btn btn-outline-secondary" @click="resetForm">
                            Очистить
                        </button>
                    </div>
                </fieldset>
            </form>
        </div>
    </section>

    <NotePreview :note="draft" />
</template>
