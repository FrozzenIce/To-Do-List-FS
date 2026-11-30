import { useState } from 'react';
import { Link } from 'react-router-dom';

import { useTasks } from './context/TaskContext';
import TaskList from './components/TaskList';
import TaskModal from './components/TaskModal';
import ConfirmDialog from './components/ConfirmDialog';

import './styles/Dashboard.css';

function Dashboard() {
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

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);
    const [modalError, setModalError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [pageError, setPageError] = useState('');

    const [taskToDelete, setTaskToDelete] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const totalTasks = tasks.length;

    const pendingTasks = tasks.filter(
        (task) => Number(task.status) === 0
    ).length;

    const inProgressTasks = tasks.filter(
        (task) => Number(task.status) === 1
    ).length;

    const completedTasks = tasks.filter(
        (task) => Number(task.status) === 2
    ).length;

    const recentTasks = [...tasks]
        .sort((a, b) => {
            return new Date(b.created_at) - new Date(a.created_at);
        })
        .slice(0, 5);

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
            <div className="dashboard-loading">
                <p>Loading your dashboard...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="dashboard-error">
                <h2>Unable to load dashboard</h2>
                <p>{error}</p>
            </div>
        );
    }

    return (
        <div className="dashboard-page">
            <header className="dashboard-header">
                <div>
                    <h1>Dashboard</h1>
                    <p>Here's an overview of your tasks.</p>
                </div>

                <button
                    type="button"
                    className="dashboard-create-button"
                    onClick={openCreateModal}
                >
                    + Create Task
                </button>
            </header>

            <section className="dashboard-statistics">
                <article className="stat-card">
                    <span className="stat-label">Total Tasks</span>
                    <h2>{totalTasks}</h2>
                </article>

                <article className="stat-card">
                    <span className="stat-label">Pending</span>
                    <h2>{pendingTasks}</h2>
                </article>

                <article className="stat-card">
                    <span className="stat-label">In Progress</span>
                    <h2>{inProgressTasks}</h2>
                </article>

                <article className="stat-card">
                    <span className="stat-label">Completed</span>
                    <h2>{completedTasks}</h2>
                </article>
            </section>

            <section className="dashboard-recent">
                <div className="dashboard-section-header">
                    <div>
                        <h2>Recent Tasks</h2>
                        <p>Your latest five tasks.</p>
                    </div>

                    <Link to="/tasks" className="dashboard-view-all">
                        View All
                    </Link>
                </div>

                {pageError && (
                    <p className="dashboard-page-error" role="alert">
                        {pageError}
                    </p>
                )}

                <TaskList
                    tasks={recentTasks}
                    onEdit={openEditModal}
                    onDelete={openDeleteDialog}
                    emptyMessage="Create your first task to get started."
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

export default Dashboard;