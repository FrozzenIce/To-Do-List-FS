import { request } from './api';

const TASKS_ENDPOINT = '/tasks';

export function getAllTasks() {
    return request(TASKS_ENDPOINT);
}

export function getTaskById(taskId) {
    return request(`${TASKS_ENDPOINT}/${taskId}`);
}

export function createTask(taskData) {
    return request(TASKS_ENDPOINT, {
        method: 'POST',
        body: JSON.stringify(taskData),
    });
}

export function updateTask(taskId, taskData) {
    return request(`${TASKS_ENDPOINT}/${taskId}`, {
        method: 'PUT',
        body: JSON.stringify(taskData),
    });
}

export function deleteTask(taskId) {
    return request(`${TASKS_ENDPOINT}/${taskId}`, {
        method: 'DELETE',
    });
}

export function getTasksByCategory(categoryId) {
    return request(`${TASKS_ENDPOINT}/category/${categoryId}`);
}

export function getTasksByPriority(priorityId) {
    return request(`${TASKS_ENDPOINT}/priority/${priorityId}`);
}

export function getTasksByStatus(status) {
    return request(`${TASKS_ENDPOINT}/status/${status}`);
}

export function searchTasks(keyword) {
    const params = new URLSearchParams({ keyword });

    return request(`${TASKS_ENDPOINT}/search?${params.toString()}`);
}