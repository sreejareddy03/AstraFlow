
import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';

function TaskForm({ onAddTask, onClose }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    owner: '',
    priority: 'Medium',
    deadline: '',
    status: 'Pending',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert('Please enter a task title.');
      return;
    }

    onAddTask?.({
      ...formData,
      id: Date.now(),
    });

    setFormData({
      title: '',
      description: '',
      owner: '',
      priority: 'Medium',
      deadline: '',
      status: 'Pending',
    });

    onClose?.();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>Create New Task</h2>

          <button
            type="button"
            className="close-button"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Task Title *</label>
            <input
              type="text"
              name="title"
              placeholder="Enter task title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              placeholder="Enter task description"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Assigned To</label>
            <input
              type="text"
              name="owner"
              placeholder="Enter team member name"
              value={formData.owner}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Priority</label>
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div className="form-group">
            <label>Deadline</label>
            <input
              type="date"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="primary-button">
            <Plus size={16} />
            Create Task
          </button>
        </form>
      </div>
    </div>
  );
}

export default TaskForm;
