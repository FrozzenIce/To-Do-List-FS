import {
    createContext,
    useContext,
    useEffect,
    useState,
} from 'react';

import {
    getAllTasks,
    createTask as createTaskRequest,
    updateTask as updateTaskRequest,
    deleteTask as deleteTaskRequest,
} from '../services/taskService';

import {
    getAllCategories,
    createCategory as createCategoryRequest,
    updateCategory as updateCategoryRequest,
    deleteCategory as deleteCategoryRequest,
} from '../services/categoryService';

import { getAllPriorities } from '../services/priorityService';

const TaskContext = createContext(null);

export function TaskProvider({ children }) {
    const [tasks, setTasks] = useState([]);
    const [categories, setCategories] = useState([]);
    const [priorities, setPriorities] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Fetch all tasks.
    async function refreshTasks() {
        const response = await getAllTasks();
        setTasks(response.tasks || []);
    }

    // Fetch all categories.
    async function refreshCategories() {
        const response = await getAllCategories();
        setCategories(response.categories || []);
    }

    // Load initial application data.
    useEffect(() => {
        async function loadInitialData() {
            setLoading(true);
            setError('');

            try {
                const [
                    taskResponse,
                    categoryResponse,
                    priorityResponse,
                ] = await Promise.all([
                    getAllTasks(),
                    getAllCategories(),
                    getAllPriorities(),
                ]);

                setTasks(taskResponse.tasks || []);
                setCategories(categoryResponse.categories || []);
                setPriorities(priorityResponse.priorities || []);
            } catch (err) {
                setError(
                    err.message || 'Unable to load application data.'
                );
            } finally {
                setLoading(false);
            }
        }

        loadInitialData();
    }, []);

    // Task operations.
    async function addTask(taskData) {
        await createTaskRequest(taskData);
        await refreshTasks();
    }

    async function editTask(taskId, taskData) {
        await updateTaskRequest(taskId, taskData);
        await refreshTasks();
    }

    async function removeTask(taskId) {
        await deleteTaskRequest(taskId);
        await refreshTasks();
    }

    // Category operations.
    async function addCategory(categoryName) {
        await createCategoryRequest(categoryName);
        await refreshCategories();
    }

    async function editCategory(categoryId, categoryName) {
        await updateCategoryRequest(categoryId, categoryName);
        await refreshCategories();
    }

    async function removeCategory(categoryId) {
        await deleteCategoryRequest(categoryId);
        await refreshCategories();
    }

    const value = {
        tasks,
        categories,
        priorities,
        loading,
        error,

        refreshTasks,
        refreshCategories,

        addTask,
        editTask,
        removeTask,

        addCategory,
        editCategory,
        removeCategory,
    };

    return (
        <TaskContext.Provider value={value}>
            {children}
        </TaskContext.Provider>
    );
}

export function useTasks() {
    const context = useContext(TaskContext);

    if (!context) {
        throw new Error(
            'useTasks must be used within a TaskProvider'
        );
    }

    return context;
}