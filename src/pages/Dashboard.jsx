import { useState, useEffect } from 'react';
import API from '../api/api';
import TaskForm from '../components/TaskForm';
import TaskCard from '../components/TaskCard';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await API.get('/tasks');
        setTasks(res.data);
      } catch (error) {
        alert('Failed to fetch tasks');
      } finally {
        setIsLoading(false);
      }
    };
    fetchTasks();
  }, []);

  const handleAddTask = async (title) => {
    try {
      const res = await API.post('/tasks', { title });
      setTasks([...tasks, res.data]);
    } catch (error) {
      alert('Failed to add task');
    }
  };

  const handleUpdateTask = (updatedTask) => {
    setTasks(tasks.map(task => (task._id === updatedTask._id ? updatedTask : task)));
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task._id !== id));
  };

  const pendingTasks = tasks.filter((task) => !task.completed);
  const completedTasks = tasks.filter((task) => task.completed);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-64px)]">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-8 bg-gray-100 min-h-[calc(100vh-64px)]">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">My Tasks</h1>
      <div className="max-w-3xl mx-auto">
        <TaskForm onAddTask={handleAddTask} />
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Pending Tasks Column */}
          <div className="bg-gray-200 p-4 rounded-md shadow-inner">
            <h2 className="text-xl font-semibold mb-4 text-center text-gray-700">Pending</h2>
            <div className="space-y-4">
              {pendingTasks.length > 0 ? (
                pendingTasks.map((task) => (
                  <TaskCard key={task._id} task={task} onUpdate={handleUpdateTask} onDelete={handleDeleteTask} />
                ))
              ) : (
                <p className="text-center text-gray-500">No pending tasks. Great job!</p>
              )}
            </div>
          </div>

          {/* Completed Tasks Column */}
          <div className="bg-gray-200 p-4 rounded-md shadow-inner">
            <h2 className="text-xl font-semibold mb-4 text-center text-gray-700">Completed</h2>
            <div className="space-y-4">
              {completedTasks.length > 0 ? (
                completedTasks.map((task) => (
                  <TaskCard key={task._id} task={task} onUpdate={handleUpdateTask} onDelete={handleDeleteTask} />
                ))
              ) : (
                <p className="text-center text-gray-500">No completed tasks yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;