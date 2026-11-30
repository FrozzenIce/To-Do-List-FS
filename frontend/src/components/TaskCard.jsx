import './styles/TaskCard.css';

const STATUS_LABELS = {
    0: 'Pending',
    1: 'In Progress',
    2: 'Completed',
};

const PRIORITY_LABELS = {
    1: 'None',
    2: 'Low',
    3: 'Medium',
    4: 'High',
};

function TaskCard({ task, onEdit, onDelete }) {
    const status = STATUS_LABELS[task.status] || 'Unknown';

    const priority =
        PRIORITY_LABELS[task.priority_id] || 'Unknown';

    const formattedDate = task.created_at
        ? new Date(task.created_at).toLocaleDateString()
        : 'Unknown';

    return (
        <article className="task-card">
            <div className="task-card-content">
                <div className="task-card-header">
                    <h3 className="task-card-title">
                        {task.title}
                    </h3>

                    <span
                        className={`task-status status-${task.status}`}
                    >
                        {status}
                    </span>
                </div>

                <div className="task-card-details">
                    <span className={`task-priority priority-${task.priority_id}`}>
                        {priority} Priority
                    </span>

                    <span className="task-date">
                        Created: {formattedDate}
                    </span>
                </div>
            </div>

            <div className="task-card-actions">
                <button
                    type="button"
                    className="task-edit-button"
                    onClick={() => onEdit?.(task)}
                    aria-label={`Edit ${task.title}`}
                >
                    Edit
                </button>

                <button
                    type="button"
                    className="task-delete-button"
                    onClick={() => onDelete?.(task.task_id)}
                    aria-label={`Delete ${task.title}`}
                >
                    Delete
                </button>
            </div>
        </article>
    );
}

export default TaskCard;