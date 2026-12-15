import React, { useState } from 'react';
import {
  LayoutDashboard, ClipboardList, BrainCircuit,
  Bot, ChartNoAxesCombined, Settings, Bell,
  Plus, Search, Clock, CheckCircle2, AlertTriangle,
  ArrowUpRight, Menu, X, Trash2, Pencil, Send,
  Sparkles, CalendarDays, Users, LogOut
} from 'lucide-react';

import Dashboard from './components/Dashboard';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';

import {
  ResponsiveContainer, BarChart, Bar,
  XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell
} from 'recharts';

const initialTasks = [
  {
    id: 1,
    title: 'Website redesign',
    description: 'Complete the new company website UI',
    owner: 'Alex Morgan',
    priority: 'High',
    status: 'In Progress',
    deadline: '2026-12-18'
  },
  {
    id: 2,
    title: 'Marketing campaign',
    description: 'Prepare social media campaign',
    owner: 'Sarah Lee',
    priority: 'Medium',
    status: 'Pending',
    deadline: '2026-12-20'
  },
  {
    id: 3,
    title: 'Database optimization',
    description: 'Improve database performance',
    owner: 'John Smith',
    priority: 'High',
    status: 'Completed',
    deadline: '2026-12-12'
  },
  {
    id: 4,
    title: 'Customer feedback',
    description: 'Analyze customer feedback reports',
    owner: 'Emma Wilson',
    priority: 'Low',
    status: 'Delayed',
    deadline: '2026-12-10'
  }
];

const navigation = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Tasks', icon: ClipboardList },
  { name: 'ML Predictions', icon: BrainCircuit },
  { name: 'AI Assistant', icon: Bot },
  { name: 'Analytics', icon: ChartNoAxesCombined }
];

const chartData = [
  { name: 'Mon', completed: 12, pending: 5 },
  { name: 'Tue', completed: 18, pending: 8 },
  { name: 'Wed', completed: 15, pending: 6 },
  { name: 'Thu', completed: 24, pending: 9 },
  { name: 'Fri', completed: 20, pending: 4 },
  { name: 'Sat', completed: 27, pending: 7 },
  { name: 'Sun', completed: 23, pending: 3 }
];

const pieColors = ['#9278f5', '#38bdf8', '#34d399', '#fb7185'];

function App() {
  const [activePage, setActivePage] = useState('Dashboard');

  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('astraflow_tasks')) || initialTasks;
    } catch {
      return initialTasks;
    }
  });

  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [chatInput, setChatInput] = useState('');

  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hello! I am AstraFlow AI. I can help you understand your tasks, workflow performance and priorities. How can I help you today?'
    }
  ]);

  const [form, setForm] = useState({
    title: '',
    description: '',
    owner: '',
    priority: 'Medium',
    status: 'Pending',
    deadline: ''
  });

  // Save tasks in local storage
  const saveTasks = (updated) => {
    setTasks(updated);
    localStorage.setItem('astraflow_tasks', JSON.stringify(updated));
  };

  // Task statistics
  const completed = tasks.filter(t => t.status === 'Completed').length;
  const pending = tasks.filter(t => t.status === 'Pending').length;
  const delayed = tasks.filter(t => t.status === 'Delayed').length;

  const progress = tasks.length
    ? Math.round(completed / tasks.length * 100)
    : 0;

  // Search and filter tasks
  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(search.toLowerCase()) ||
    (task.owner || '').toLowerCase().includes(search.toLowerCase())
  );

  // Open create task form
  const openCreate = () => {
    setEditingTask(null);

    setForm({
      title: '',
      description: '',
      owner: '',
      priority: 'Medium',
      status: 'Pending',
      deadline: ''
    });

    setShowModal(true);
  };

  // Open edit task form
  const openEdit = (task) => {
    setEditingTask(task.id);

    setForm({
      title: task.title,
      description: task.description,
      owner: task.owner || '',
      priority: task.priority || 'Medium',
      status: task.status || 'Pending',
      deadline: task.deadline || ''
    });

    setShowModal(true);
  };

  // Save edited task
  const handleSave = (e) => {
    e.preventDefault();

    if (!form.title.trim()) return;

    if (editingTask) {
      saveTasks(
        tasks.map(t =>
          t.id === editingTask
            ? { ...form, id: editingTask }
            : t
        )
      );
    } else {
      saveTasks([
        ...tasks,
        { ...form, id: Date.now() }
      ]);
    }

    setShowModal(false);
  };

  // Add task from TaskForm component
  const handleAddTask = (newTask) => {
    const taskToSave = {
      ...newTask,
      owner: newTask.owner || '',
      deadline: newTask.deadline || newTask.dueDate || ''
    };

    delete taskToSave.dueDate;

    saveTasks([...tasks, taskToSave]);
  };

  // Delete task
  const deleteTask = (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      saveTasks(tasks.filter(t => t.id !== id));
    }
  };

  // Update task status
  const updateStatus = (id, status) => {
    saveTasks(
      tasks.map(t =>
        t.id === id ? { ...t, status } : t
      )
    );
  };

  // AI Assistant message handler
  const sendMessage = () => {
    if (!chatInput.trim()) return;

    const question = chatInput.trim();

    setMessages(prev => [
      ...prev,
      { role: 'user', text: question }
    ]);

    setChatInput('');

    setTimeout(() => {
      const answer = `You currently have ${tasks.length} tasks, ${completed} completed, ${pending} pending and ${delayed} delayed. Your overall completion rate is ${progress}%. This is a local demo response. Connect the AI backend to enable intelligent workflow recommendations.`;

      setMessages(prev => [
        ...prev,
        { role: 'assistant', text: answer }
      ]);
    }, 500);
  };

  // Page descriptions
  const getPageDescription = () => ({
    Dashboard: 'Monitor your business workflows and team productivity.',
    Tasks: 'Create, assign and manage your business tasks.',
    'ML Predictions': 'Understand predicted task delays and completion times.',
    'AI Assistant': 'Ask questions and get workflow insights.',
    Analytics: 'Analyze workflow performance and productivity.'
  })[activePage];

  // Dashboard statistics for Analytics
  const renderStats = () => (
    <div className="stats-grid">
      {[
        {
          title: 'Total Tasks',
          value: tasks.length,
          icon: ClipboardList,
          color: 'purple'
        },
        {
          title: 'Completed',
          value: completed,
          icon: CheckCircle2,
          color: 'green'
        },
        {
          title: 'Pending',
          value: pending,
          icon: Clock,
          color: 'orange'
        },
        {
          title: 'Delayed',
          value: delayed,
          icon: AlertTriangle,
          color: 'red'
        }
      ].map(item => (
        <div className="stat-card" key={item.title}>
          <div className={`stat-icon ${item.color}`}>
            <item.icon size={19} />
          </div>

          <span className="stat-title">
            {item.title}
          </span>

          <strong className="stat-value">
            {item.value}
          </strong>

          <span className="stat-subtitle">
            Current workflow overview
          </span>
        </div>
      ))}
    </div>
  );

  // Dashboard component
  const renderDashboard = () => (
    <Dashboard
      tasks={tasks}
      onStatusChange={updateStatus}
      onDelete={deleteTask}
      onEdit={openEdit}
    />
  );

  // ML Predictions page
  const renderPredictions = () => (
    <>
      <div className="prediction-banner">
        <div className="prediction-banner-icon">
          <Sparkles size={24} />
        </div>

        <div>
          <strong>AI-Powered Workflow Intelligence</strong>
          <p>
            Machine learning prediction interface.
            Connect your ML API for real predictions.
          </p>
        </div>

        <BrainCircuit className="banner-sparkle" size={27} />
      </div>

      <div className="prediction-grid">
        {[
          {
            title: 'Delay Risk Analysis',
            description: 'Tasks requiring attention',
            icon: AlertTriangle,
            value: delayed,
            detail: 'Currently delayed',
            risk: delayed ? 'Needs attention' : 'No delayed tasks'
          },
          {
            title: 'Completion Estimate',
            description: 'Overall completion progress',
            icon: Clock,
            value: `${progress}%`,
            detail: 'Current completion',
            risk: 'Demo calculation'
          },
          {
            title: 'Task Prioritization',
            description: 'High priority tasks',
            icon: ArrowUpRight,
            value: tasks.filter(t => t.priority === 'High').length,
            detail: 'High priority tasks',
            risk: 'Review priority'
          },
          {
            title: 'Workflow Health',
            description: 'Overall task completion',
            icon: CheckCircle2,
            value: tasks.length
              ? `${100 - Math.round(delayed / tasks.length * 100)}%`
              : '0%',
            detail: 'Non-delayed tasks',
            risk: 'Demo calculation'
          }
        ].map(item => (
          <div className="panel prediction-card" key={item.title}>
            <div className="prediction-card-top">
              <div className="prediction-icon">
                <item.icon size={20} />
              </div>

              <span className="panel-tag">
                Demo
              </span>
            </div>

            <h3>{item.title}</h3>

            <p className="muted">
              {item.description}
            </p>

            <div className="prediction-detail">
              <span>{item.detail}</span>
              <strong>{item.value}</strong>
            </div>

            <div className="prediction-foot">
              {item.risk}
            </div>
          </div>
        ))}
      </div>

      <p className="muted small-note">
        These are demonstration indicators, not trained machine-learning predictions.
      </p>
    </>
  );

  // AI Assistant page
  const renderChat = () => (
    <div className="panel chat-panel">
      <div className="chat-header">
        <div className="chat-avatar">
          <Bot size={21} />
        </div>

        <div>
          <strong>AstraFlow AI Assistant</strong>
          <span>
            <i /> Demo assistant active
          </span>
        </div>

        <span className="ai-tag">
          AI ASSISTANT
        </span>
      </div>

      <div className="chat-messages">
        {messages.map((message, index) => (
          <div
            className={`chat-message ${message.role === 'user' ? 'user' : ''}`}
            key={index}
          >
            {message.role === 'assistant' && (
              <div className="message-avatar">
                <Bot size={17} />
              </div>
            )}

            <div className="message-bubble">
              {message.text}
            </div>
          </div>
        ))}
      </div>

      <div className="suggestion-list">
        {[
          'Show my pending tasks',
          'How is my workflow performing?',
          'Which tasks need attention?'
        ].map(s => (
          <button
            key={s}
            onClick={() => setChatInput(s)}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="chat-input-area">
        <input
          placeholder="Ask something about your workflow..."
          value={chatInput}
          onChange={e => setChatInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage()}
        />

        <button
          className="primary-btn"
          onClick={sendMessage}
        >
          <Send size={17} />
        </button>
      </div>
    </div>
  );

  // Analytics page
  const renderAnalytics = () => (
    <>
      {renderStats()}

      <div className="analytics-grid">
        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Task Distribution</h3>
              <p>Current task status breakdown</p>
            </div>
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'Completed', value: completed },
                    { name: 'Pending', value: pending },
                    {
                      name: 'In Progress',
                      value: tasks.filter(t => t.status === 'In Progress').length
                    },
                    { name: 'Delayed', value: delayed }
                  ].filter(d => d.value > 0)}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={85}
                  label
                >
                  {pieColors.map((color, index) => (
                    <Cell key={index} fill={color} />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Performance Summary</h3>
              <p>Current workflow indicators</p>
            </div>
          </div>

          <div className="progress-info">
            <span>Total tasks</span>
            <strong>{tasks.length}</strong>
          </div>

          <div className="progress-info">
            <span>Completed tasks</span>
            <strong>{completed}</strong>
          </div>

          <div className="progress-info">
            <span>Pending tasks</span>
            <strong>{pending}</strong>
          </div>

          <div className="progress-info">
            <span>Delayed tasks</span>
            <strong>{delayed}</strong>
          </div>

          <div className="progress-info">
            <span>Completion rate</span>
            <strong>{progress}%</strong>
          </div>
        </div>
      </div>

      <TaskList
        tasks={tasks}
        onStatusChange={updateStatus}
        onDelete={deleteTask}
        onEdit={openEdit}
      />
    </>
  );

  return (
    <div className="app-layout">

      {mobileMenu && (
        <div
          className="mobile-overlay"
          onClick={() => setMobileMenu(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${mobileMenu ? 'sidebar-open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-icon">
            <Sparkles size={20} />
          </div>

          <span>
            Astra<span className="brand-accent">Flow</span>
          </span>

          <button
            className="mobile-close"
            onClick={() => setMobileMenu(false)}
          >
            <X />
          </button>
        </div>

        <p className="workspace-label">
          WORKSPACE
        </p>

        <nav>
          {navigation.map(item => (
            <a
              href="#"
              key={item.name}
              className={activePage === item.name ? 'active' : ''}
              onClick={e => {
                e.preventDefault();
                setActivePage(item.name);
                setSearch('');
                setMobileMenu(false);
              }}
            >
              <item.icon size={18} />
              {item.name}
            </a>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <Sparkles size={19} />
            <strong>Work smarter with AI</strong>
            <span>
              Let intelligent automation improve your workflow.
            </span>
          </div>

          <div className="user-profile">
            <div className="avatar">A</div>

            <div className="user-info">
              <strong>Admin User</strong>
              <span>Workspace Administrator</span>
            </div>

            <LogOut size={17} color="#8994ac" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-area">
        <header className="topbar">
          <div
            className="row"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12
            }}
          >
            <button
              className="icon-btn mobile-menu"
              onClick={() => setMobileMenu(true)}
            >
              <Menu />
            </button>

            <div className="breadcrumb">
              Workspace <span>/</span> {activePage}
            </div>
          </div>

          <div className="topbar-right">
            <span className="online-indicator">
              <i /> System Online
            </span>

            <button className="icon-btn notification-btn">
              <Bell size={18} />
            </button>

            <div className="avatar small-avatar">
              A
            </div>
          </div>
        </header>

        <section className="page-content">
          <div className="page-heading">
            <div>
              <span className="eyebrow">
                ASTRAFLOW WORKSPACE
              </span>

              <h1>{activePage}</h1>

              <p>{getPageDescription()}</p>
            </div>

            {activePage !== 'AI Assistant' &&
              activePage !== 'ML Predictions' && (
                <button
                  className="primary-btn"
                  onClick={openCreate}
                >
                  <Plus size={17} /> Create Task
                </button>
              )}
          </div>

          {/* Dashboard */}
          {activePage === 'Dashboard' && renderDashboard()}

          {/* Tasks */}
          {activePage === 'Tasks' && (
            <TaskList
              tasks={filteredTasks}
              onStatusChange={updateStatus}
              onDelete={deleteTask}
              onEdit={openEdit}
            />
          )}

          {/* ML Predictions */}
          {activePage === 'ML Predictions' && renderPredictions()}

          {/* AI Assistant */}
          {activePage === 'AI Assistant' && renderChat()}

          {/* Analytics */}
          {activePage === 'Analytics' && renderAnalytics()}
        </section>
      </main>

      {/* Create Task Modal */}
      {showModal && !editingTask && (
        <TaskForm
          onAddTask={handleAddTask}
          onClose={() => setShowModal(false)}
        />
      )}

      {/* Edit Task Modal */}
      {showModal && editingTask && (
        <div
          className="modal-backdrop"
          onClick={() => setShowModal(false)}
        >
          <form
            className="task-modal"
            onSubmit={handleSave}
            onClick={e => e.stopPropagation()}
          >
            <div className="modal-heading">
              <div>
                <span className="eyebrow">
                  WORKFLOW MANAGEMENT
                </span>

                <h2>Edit Task</h2>
              </div>

              <button
                type="button"
                className="icon-btn"
                onClick={() => setShowModal(false)}
              >
                <X />
              </button>
            </div>

            <label>
              Task Title
              <input
                required
                value={form.title}
                onChange={e =>
                  setForm({ ...form, title: e.target.value })
                }
                placeholder="Enter task title"
              />
            </label>

            <label>
              Description
              <textarea
                rows="3"
                value={form.description}
                onChange={e =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Describe the task"
              />
            </label>

            <label>
              Assigned To
              <input
                value={form.owner}
                onChange={e =>
                  setForm({ ...form, owner: e.target.value })
                }
                placeholder="Enter team member name"
              />
            </label>

            <div className="form-grid">
              <label>
                Priority
                <select
                  value={form.priority}
                  onChange={e =>
                    setForm({ ...form, priority: e.target.value })
                  }
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </label>

              <label>
                Status
                <select
                  value={form.status}
                  onChange={e =>
                    setForm({ ...form, status: e.target.value })
                  }
                >
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                  <option>Delayed</option>
                </select>
              </label>
            </div>

            <label>
              Deadline
              <input
                type="date"
                value={form.deadline}
                onChange={e =>
                  setForm({ ...form, deadline: e.target.value })
                }
              />
            </label>

            <div className="modal-actions">
              <button
                type="button"
                className="secondary-btn"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="primary-btn"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}

export default App;
