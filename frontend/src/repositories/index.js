import { localNotesRepository } from './localNotesRepository.js';
import { apiNotesRepository } from './apiNotesRepository.js';

export const storageMode = import.meta.env.VITE_STORAGE_MODE || 'local';


export const repository = {
    local: localNotesRepository,
    api: apiNotesRepository
}[storageMode];
