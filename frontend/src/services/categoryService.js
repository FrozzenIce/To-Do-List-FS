import { request } from './api';

const CATEGORY_ENDPOINT = '/category';

export function getAllCategories() {
    return request(CATEGORY_ENDPOINT);
}

export function getCategoryById(categoryId) {
    return request(`${CATEGORY_ENDPOINT}/${categoryId}`);
}

export function createCategory(categoryName) {
    return request(CATEGORY_ENDPOINT, {
        method: 'POST',
        body: JSON.stringify({ categoryName }),
    });
}

export function updateCategory(categoryId, categoryName) {
    return request(`${CATEGORY_ENDPOINT}/${categoryId}`, {
        method: 'PUT',
        body: JSON.stringify({ categoryName }),
    });
}

export function deleteCategory(categoryId) {
    return request(`${CATEGORY_ENDPOINT}/${categoryId}`, {
        method: 'DELETE',
    });
}