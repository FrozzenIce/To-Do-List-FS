import { useMemo, useState } from 'react';

import { useTasks } from './context/TaskContext';
import TaskList from './components/TaskList';
import TaskModal from './components/TaskModal';
import ConfirmDialog from './components/ConfirmDialog';

import './styles/AllTasks.css';

function AllTasks() {
    const {
        tasks,
        categories,
        priorities,
        loading,
        error,
        addTask,
        editTask,
        removeTask,
    } = useTasks();

    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [priorityFilter, setPriorityFilter] = useState('all');
    const [categoryFilter, setCategoryFilter] = useState('all');

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);
    const [modalError, setModalError] = useState('');
    const [pageError, setPageError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [taskToDelete, setTaskToDelete] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);

    // Apply search and filters to the task collection.
    const filteredTasks = useMemo(() => {
        return tasks.filter((task) => {
            const matchesSearch = task.title
                .toLowerCase()
                .includes(search.trim().toLowerCase());

            const matchesStatus =
                statusFilter === 'all' ||
                Number(task.status) === Number(statusFilter);

            const matchesPriority =
                priorityFilter === 'all' ||
                Number(task.priority_id) === Number(priorityFilter);

            const matchesCategory =
                categoryFilter === 'all' ||
                Number(task.category_id) === Number(categoryFilter);

            return (
                matchesSearch &&
                matchesStatus &&
                matchesPriority &&
                matchesCategory
            );
        });
    }, [
        tasks,
        search,
        statusFilter,
        priorityFilter,
        categoryFilter,
    ]);

    function clearFilters() {
        setSearch('');
        setStatusFilter('all');
        setPriorityFilter('all');
        setCategoryFilter('all');
    }

    function openCreateModal() {
        setSelectedTask(null);
        setModalError('');
        setIsModalOpen(true);
    }

    function openEditModal(task) {
        setSelectedTask(task);
        setModalError('');
        setIsModalOpen(true);
    }

    function closeModal() {
        if (isSubmitting) {
            return;
        }

        setIsModalOpen(false);
        setSelectedTask(null);
        setModalError('');
    }

    async function handleTaskSubmit(taskData) {
        setModalError('');
        setIsSubmitting(true);

        try {
            if (selectedTask) {
                await editTask(selectedTask.task_id, taskData);
            } else {
                await addTask(taskData);
            }

            setIsModalOpen(false);
            setSelectedTask(null);
        } catch (err) {
            setModalError(
                err.message || 'Unable to save the task.'
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    function openDeleteDialog(taskId) {
        setPageError('');
        setTaskToDelete(taskId);
    }

    async function handleDeleteTask() {
        if (taskToDelete === null) {
            return;
        }

        setPageError('');
        setIsDeleting(true);

        try {
            await removeTask(taskToDelete);
            setTaskToDelete(null);
        } catch (err) {
            setPageError(
                err.message || 'Unable to delete the task.'
            );
        } finally {
            setIsDeleting(false);
        }
    }

    if (loading) {
        return (
            <div className="all-tasks-loading">
                Loading your tasks...
            </div>
        );
    }

    if (error) {
        return (
            <div className="all-tasks-error">
                <h2>Unable to load tasks</h2>
                <p>{error}</p>
            </div>
        );
    }

    return (
        <div className="all-tasks-page">
            <header className="all-tasks-header">
                <div>
                    <h1>All Tasks</h1>
                    <p>Manage and organize all your tasks.</p>
                </div>

                <button
                    type="button"
                    className="all-tasks-create-button"
                    onClick={openCreateModal}
                >
                    + Create Task
                </button>
            </header>

            <section className="task-filters">
                <div className="task-search-field">
                    <label htmlFor="task-search">
                        Search
                    </label>

                    <input
                        id="task-search"
                        type="search"
                        value={search}
                        onChange={(event) =>
                            setSearch(event.target.value)
                        }
                        placeholder="Search by task title..."
                    />
                </div>

                <div className="task-filter-field">
                    <label htmlFor="status-filter">
                        Status
                    </label>

                    <select
                        id="status-filter"
                        value={statusFilter}
                        onChange={(event) =>
                            setStatusFilter(event.target.value)
                        }
                    >
                        <option value="all">All Statuses</option>
                        <option value="0">Pending</option>
                        <option value="1">In Progress</option>
                        <option value="2">Completed</option>
                    </select>
                </div>

                <div className="task-filter-field">
                    <label htmlFor="priority-filter">
                        Priority
                    </label>

                    <select
                        id="priority-filter"
                        value={priorityFilter}
                        onChange={(event) =>
                            setPriorityFilter(event.target.value)
                        }
                    >
                        <option value="all">All Priorities</option>

                        {priorities.map((priority) => (
                            <option
                                key={priority.priority_id}
                                value={priority.priority_id}
                            >
                                {priority.priority_name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="task-filter-field">
                    <label htmlFor="category-filter">
                        Category
                    </label>

                    <select
                        id="category-filter"
                        value={categoryFilter}
                        onChange={(event) =>
                            setCategoryFilter(event.target.value)
                        }
                    >
                        <option value="all">All Categories</option>

                        {categories.map((category) => (
                            <option
                                key={category.category_id}
                                value={category.category_id}
                            >
                                {category.category_name}
                            </option>
                        ))}
                    </select>
                </div>

                <button
                    type="button"
                    className="clear-filters-button"
                    onClick={clearFilters}
                >
                    Clear Filters
                </button>
            </section>

            <section className="all-tasks-results">
                <div className="all-tasks-results-header">
                    <h2>Tasks</h2>

                    <span>
                        {filteredTasks.length} of {tasks.length} tasks
                    </span>
                </div>

                {pageError && (
                    <p className="all-tasks-page-error" role="alert">
                        {pageError}
                    </p>
                )}

                <TaskList
                    tasks={filteredTasks}
                    onEdit={openEditModal}
                    onDelete={openDeleteDialog}
                    emptyMessage={
                        tasks.length === 0
                            ? 'Create your first task to get started.'
                            : 'Try changing your search or filters.'
                    }
                />
            </section>

            <TaskModal
                isOpen={isModalOpen}
                onClose={closeModal}
                onSubmit={handleTaskSubmit}
                task={selectedTask}
                categories={categories}
                priorities={priorities}
                isSubmitting={isSubmitting}
                error={modalError}
            />

            <ConfirmDialog
                isOpen={taskToDelete !== null}
                title="Delete Task"
                message="Are you sure you want to delete this task? This action cannot be undone."
                confirmLabel="Delete Task"
                onConfirm={handleDeleteTask}
                onCancel={() => setTaskToDelete(null)}
                isLoading={isDeleting}
            />
        </div>
    );
}

export default AllTasks;