const baseUrl = '/api/notes';

async function request(path, method = 'GET', data) {
    let response;
    try {
        response = await fetch(baseUrl + path, {
            method,
            headers: data ? { 'Content-Type': 'application/json' } : {},
            body: JSON.stringify(data),
            signal: AbortSignal.timeout(15000)
        });
    } catch {
        throw new Error('Нет связи с API.');
    }


    if (response.status === 204) return;

    const result = await response.json().catch(() => null);
    if (!response.ok || !result) {
        throw new Error(result?.error || 'API недоступен. ');
    }
    return result;
}

export const apiNotesRepository = {
    getAll: () => request(''),
    create: draft => request('', 'POST', draft),
    update: draft => request('/' + draft.id, 'PUT', draft),
    remove: id => request('/' + id, 'DELETE')
};
