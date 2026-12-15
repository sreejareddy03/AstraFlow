
import React from 'react';
import {
  CheckCircle2,
  Clock,
  ListTodo,
  AlertCircle,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';

function Dashboard({ tasks = [], onCreateTask }) {
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === 'Completed'
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === 'Pending'
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === 'In Progress'
  ).length;

  const chartData = [
    { name: 'Pending', tasks: pendingTasks },
    { name: 'In Progress', tasks: inProgressTasks },
    { name: 'Completed', tasks: completedTasks },
  ];

  const stats = [
    {
      title: 'Total Tasks',
      value: totalTasks,
      icon: ListTodo,
    },
    {
      title: 'Completed Tasks',
      value: completedTasks,
      icon: CheckCircle2,
    },
    {
      title: 'Pending Tasks',
      value: pendingTasks,
      icon: Clock,
    },
    {
      title: 'In Progress',
      value: inProgressTasks,
      icon: AlertCircle,
    },
  ];

  return (
    <div>
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Overview of your workflow and task performance.</p>
        </div>

        <button
          className="primary-button"
          onClick={onCreateTask}
        >
          + Create Task
        </button>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.title}>
              <div className="stat-top">
                <span>{stat.title}</span>
                <div className="stat-icon">
                  <Icon size={19} />
                </div>
              </div>

              <h2>{stat.value}</h2>
              <small>Current task overview</small>
            </div>
          );
        })}
      </div>

      <div className="panel">
        <div className="panel-heading">
          <h3>Task Status Overview</h3>
          <span>Current statistics</span>
        </div>

        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#29354d" />
              <XAxis dataKey="name" stroke="#8996ad" />
              <YAxis allowDecimals={false} stroke="#8996ad" />
              <Tooltip
                contentStyle={{
                  background: '#111a2b',
                  border: '1px solid #29354d',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
              <Bar
                dataKey="tasks"
                fill="#8170f5"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
