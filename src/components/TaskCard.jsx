import { useState } from 'react';
import API from '../api/api';

const TaskCard = ({ task, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(task.title);

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      alert("Task title cannot be empty.");
      return;
    }
    try {
      const res = await API.put(`/tasks/${task._id}`, { title: newTitle });
      onUpdate(res.data);
      setIsEditing(false);
    } catch (error) {
      alert('Failed to update task');
    }
  };

  const handleToggleCompleted = async () => {
    try {
      const res = await API.put(`/tasks/${task._id}`, { completed: !task.completed });
      onUpdate(res.data);
    } catch (error) {
      alert('Failed to update task status');
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await API.delete(`/tasks/${task._id}`);
        onDelete(task._id);
      } catch (error) {
        alert('Failed to delete task');
      }
    }
  };

  return (
    <div className={`bg-white p-4 rounded-md shadow ${task.completed ? 'opacity-70' : ''}`}>
      {isEditing ? (
        <form onSubmit={handleUpdate} className="flex flex-col space-y-2">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="border-b focus:outline-none focus:border-purple-500 text-lg"
            autoFocus
          />
          <div className="flex space-x-2">
            <button type="submit" className="bg-purple-600 text-white px-2 py-1 rounded text-sm hover:bg-purple-700 transition">Save</button>
            <button type="button" onClick={() => setIsEditing(false)} className="bg-gray-400 text-white px-2 py-1 rounded text-sm hover:bg-gray-500 transition">Cancel</button>
          </div>
        </form>
      ) : (
        <>
          <h3 className={`text-lg font-medium ${task.completed ? 'line-through text-gray-500' : ''}`}>{task.title}</h3>
          <div className="flex space-x-2 mt-2">
            <button onClick={handleToggleCompleted} className={`text-white px-2 py-1 rounded text-xs ${task.completed ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-green-500 hover:bg-green-600'}`}>
              {task.completed ? 'Mark Pending' : 'Mark Completed'}
            </button>
            <button onClick={() => setIsEditing(true)} className="bg-blue-500 text-white px-2 py-1 rounded text-xs hover:bg-blue-600 transition">Edit</button>
            <button onClick={handleDelete} className="bg-red-500 text-white px-2 py-1 rounded text-xs hover:bg-red-600 transition">Delete</button>
          </div>
        </>
      )}
    </div>
  );
};

export default TaskCard;