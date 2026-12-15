
import React from 'react';
import { ClipboardList, Pencil, Trash2 } from 'lucide-react';

function TaskList({ tasks = [], onStatusChange, onDelete, onEdit }) {
  return (
    <div className="panel table-panel">
      <div className="panel-heading">
        <div>
          <h3>Task Overview</h3>
          <p>Manage and track your workflow tasks</p>
        </div>
      </div>

      {tasks.length === 0 ? (
        <div className="empty-state">
          <ClipboardList size={35} />
          <h3>No tasks found</h3>
          <p>Create a task to get started.</p>
        </div>
      ) : (
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>TASK</th>
                <th>OWNER</th>
                <th>PRIORITY</th>
                <th>DEADLINE</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {tasks.map((task) => (
                <tr key={task.id}>
                  <td>
                    <div className="task-name">{task.title}</div>
                    <span className="task-description">
                      {task.description}
                    </span>
                  </td>

                  <td className="assignee">
                    {task.owner || 'Unassigned'}
                  </td>

                  <td>
                    <span className={`priority-badge ${(task.priority || 'Medium').toLowerCase()}`}>
                      {task.priority || 'Medium'}
                    </span>
                  </td>

                  <td>{task.deadline || 'Not set'}</td>

                  <td>
                    <select
                      className="status-select"
                      value={task.status || 'Pending'}
                      onChange={(e) =>
                        onStatusChange?.(task.id, e.target.value)
                      }
                    >
                      <option>Pending</option>
                      <option>In Progress</option>
                      <option>Completed</option>
                      <option>Delayed</option>
                    </select>
                  </td>

                  <td>
                    <div className="table-actions">
                      <button
                        className="icon-btn"
                        onClick={() => onEdit?.(task)}
                        title="Edit"
                      >
                        <Pencil size={15} />
                      </button>

                      <button
                        className="icon-btn danger-icon"
                        onClick={() => onDelete?.(task.id)}
                        title="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default TaskList;
