import TaskCard from './TaskCard';
import './styles/TaskList.css';

function TaskList({
    tasks = [],
    onEdit,
    onDelete,
    emptyMessage = 'No tasks found.',
}) {
    if (tasks.length === 0) {
        return (
            <div className="task-list-empty">
                <h3>No tasks yet</h3>
                <p>{emptyMessage}</p>
            </div>
        );
    }

    return (
        <div className="task-list">
            {tasks.map((task) => (
                <TaskCard
                    key={task.task_id}
                    task={task}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}

export default TaskList;