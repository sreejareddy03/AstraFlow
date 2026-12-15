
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
import TaskList from './TaskList';

function Dashboard({
  tasks = [],
  onStatusChange,
  onDelete,
  onEdit,
}) {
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

  const delayedTasks = tasks.filter(
    (task) => task.status === 'Delayed'
  ).length;

  const stats = [
    { title: 'Total Tasks', value: totalTasks, icon: ListTodo },
    { title: 'Completed Tasks', value: completedTasks, icon: CheckCircle2 },
    { title: 'Pending Tasks', value: pendingTasks, icon: Clock },
    { title: 'In Progress', value: inProgressTasks, icon: AlertCircle },
  ];

  const chartData = [
    { name: 'Pending', tasks: pendingTasks },
    { name: 'In Progress', tasks: inProgressTasks },
    { name: 'Completed', tasks: completedTasks },
    { name: 'Delayed', tasks: delayedTasks },
  ];

  return (
    <div>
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
          <div>
            <h3>Task Status Overview</h3>
            <p>Current workflow statistics</p>
          </div>
        </div>

        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#29354d" />
              <XAxis dataKey="name" stroke="#8996ad" />
              <YAxis allowDecimals={false} stroke="#8996ad" />
              <Tooltip />
              <Bar
                dataKey="tasks"
                fill="#8170f5"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <TaskList
        tasks={tasks.slice(0, 5)}
        onStatusChange={onStatusChange}
        onDelete={onDelete}
        onEdit={onEdit}
      />
    </div>
  );
}

export default Dashboard;
