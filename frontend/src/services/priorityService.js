import { request } from './api';

const PRIORITY_ENDPOINT = '/priority';

export function getAllPriorities() {
    return request(PRIORITY_ENDPOINT);
}

export function getPriorityById(priorityId) {
    return request(`${PRIORITY_ENDPOINT}/${priorityId}`);
}