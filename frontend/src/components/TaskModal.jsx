import { useEffect, useState } from 'react';
import './styles/TaskModal.css';

const DEFAULT_FORM = {
    taskTitle: '',
    taskPriorityId: '1',
    taskCategoryId: '',
    taskStatus: '0',
};

function TaskModal({
    isOpen,
    onClose,
    onSubmit,
    task = null,
    categories = [],
    priorities = [],
    isSubmitting = false,
    error = '',
}) {
    const [formData, setFormData] = useState(DEFAULT_FORM);

    const isEditing = Boolean(task);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        if (task) {
            setFormData({
                taskTitle: task.title || '',
                taskPriorityId: String(task.priority_id ?? 1),
                taskCategoryId: String(task.category_id ?? ''),
                taskStatus: String(task.status ?? 0),
            });
        } else {
            setFormData({
                ...DEFAULT_FORM,
                taskCategoryId: categories.length > 0
                    ? String(categories[0].category_id)
                    : '',
            });
        }
    }, [isOpen, task, categories]);

    if (!isOpen) {
        return null;
    }

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));
    }

    function handleSubmit(event) {
        event.preventDefault();

        onSubmit({
            ...formData,
            taskPriorityId: Number(formData.taskPriorityId),
            taskCategoryId: Number(formData.taskCategoryId),
            taskStatus: Number(formData.taskStatus),
        });
    }

    return (
        <div
            className="task-modal-overlay"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget && !isSubmitting) {
                    onClose();
                }
            }}
        >
            <section
                className="task-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="task-modal-title"
            >
                <div className="task-modal-header">
                    <div>
                        <h2 id="task-modal-title">
                            {isEditing ? 'Edit Task' : 'Create Task'}
                        </h2>

                        <p>
                            {isEditing
                                ? 'Update your task details.'
                                : 'Add a new task to your list.'}
                        </p>
                    </div>

                    <button
                        type="button"
                        className="task-modal-close"
                        onClick={onClose}
                        disabled={isSubmitting}
                        aria-label="Close modal"
                    >
                        &times;
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="task-modal-field">
                        <label htmlFor="taskTitle">
                            Task Title
                        </label>

                        <input
                            id="taskTitle"
                            name="taskTitle"
                            type="text"
                            value={formData.taskTitle}
                            onChange={handleChange}
                            placeholder="What needs to be done?"
                            required
                            autoFocus
                        />
                    </div>

                    <div className="task-modal-field">
                        <label htmlFor="taskPriorityId">
                            Priority
                        </label>

                        <select
                            id="taskPriorityId"
                            name="taskPriorityId"
                            value={formData.taskPriorityId}
                            onChange={handleChange}
                            required
                        >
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

                    <div className="task-modal-field">
                        <label htmlFor="taskCategoryId">
                            Category
                        </label>

                        <select
                            id="taskCategoryId"
                            name="taskCategoryId"
                            value={formData.taskCategoryId}
                            onChange={handleChange}
                            required
                        >
                            <option value="" disabled>
                                Select a category
                            </option>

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

                    <div className="task-modal-field">
                        <label htmlFor="taskStatus">
                            Status
                        </label>

                        <select
                            id="taskStatus"
                            name="taskStatus"
                            value={formData.taskStatus}
                            onChange={handleChange}
                            required
                        >
                            <option value="0">Pending</option>
                            <option value="1">In Progress</option>
                            <option value="2">Completed</option>
                        </select>
                    </div>

                    {error && (
                        <p className="task-modal-error" role="alert">
                            {error}
                        </p>
                    )}

                    <div className="task-modal-actions">
                        <button
                            type="button"
                            className="task-modal-cancel"
                            onClick={onClose}
                            disabled={isSubmitting}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="task-modal-submit"
                            disabled={
                                isSubmitting ||
                                categories.length === 0 ||
                                priorities.length === 0
                            }
                        >
                            {isSubmitting
                                ? 'Saving...'
                                : isEditing
                                    ? 'Save Changes'
                                    : 'Create Task'}
                        </button>
                    </div>
                </form>
            </section>
        </div>
    );
}

export default TaskModal;