import { useState } from 'react';
import './App.css';

interface Task {
  id: string;
  title: string;
  completed: boolean;
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'Learn Vue3', completed: false },
    { id: '2', title: 'Build TaskBuddy', completed: false },
    { id: '3', title: 'Deploy', completed: false },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [count, setCount] = useState(0);

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    
    const newTask: Task = {
      id: Date.now().toString(),
      title: newTaskTitle,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setNewTaskTitle('');
    setShowForm(false);
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>TaskBuddy</h1>
      </header>

      <main>
        <div className="tasks-section">
          <div className="tasks-header">
            <h2>My Tasks</h2>
            <div className="header-buttons">
              <button 
                onClick={() => setShowForm(!showForm)}
                className="new-task-btn"
              >
                + New Task
              </button>
              <button className="add-task-btn">Add Task</button>
            </div>
          </div>

          {showForm && (
            <form onSubmit={addTask} className="task-form">
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="Enter task title..."
                autoFocus
              />
              <button type="submit">Add Task</button>
              <button type="button" onClick={() => setShowForm(false)}>Cancel</button>
            </form>
          )}

          <ul className="task-list">
            {tasks.map(task => (
              <li key={task.id} className="task-item">
                <span className={task.completed ? 'completed' : ''}>
                  {task.title}
                </span>
                <div className="task-buttons">
                  <button 
                    onClick={() => toggleTask(task.id)}
                    className="complete-btn"
                  >
                    Complete
                  </button>
                  <button onClick={() => deleteTask(task.id)} className="delete-btn">
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="counter-widget">
          <p>Count: <span className="counter-number">{count}</span></p>
          <button onClick={() => setCount(count + 1)}>Increase +</button>
        </div>
      </main>
    </div>
  );
}

export default App;