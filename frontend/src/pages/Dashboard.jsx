import { useEffect, useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const navigate = useNavigate();

  const loadData = async () => {
    const profileRes = await API.get('/profile');
    const tasksRes = await API.get('/tasks');
    setProfile(profileRes.data);
    setTasks(tasksRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const addTask = async () => {
    if (!title) return;
    await API.post('/tasks', { title });
    setTitle('');
    loadData();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    loadData();
  };

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Dashboard</h2>

      {profile && (
        <p>
          Welcome, <b>{profile.name}</b>
          <button onClick={logout} style={{ marginLeft: 20 }}>
            Logout
          </button>
        </p>
      )}

      <h3>Add Task</h3>
      <input
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={addTask}>Add</button>

      <h3>Your Tasks</h3>
      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            {task.title}
            <button
              onClick={() => deleteTask(task.id)}
              style={{ marginLeft: 10 }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
