
import React from 'react';
import { ClipboardList, CalendarDays } from 'lucide-react';

function TaskList({ tasks = [], onStatusChange, onDelete }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <ClipboardList size={35} />
        <p>No tasks available. Create your first task!</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div className="task-card" key={task.id}>
          <div className="task-info">
            <h4>{task.title}</h4>
            <p>{task.description || 'No description provided'}</p>
            <p>
              <CalendarDays size={13} />
              {' '}Due: {task.dueDate || 'Not specified'}
            </p>
          </div>

          <div className="task-meta">
            <span className={`priority-badge ${(task.priority || 'medium').toLowerCase()}`}>
              {task.priority || 'Medium'}
            </span>

            <select
              value={task.status || 'Pending'}
              onChange={(e) => onStatusChange?.(task.id, e.target.value)}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            <button type="button" onClick={() => onDelete?.(task.id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
