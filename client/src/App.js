import React, { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  // Charger les tâches au démarrage
  useEffect(() => {
    axios.get("http://localhost:5000/tasks")
      .then(res => setTasks(res.data));
  }, []);

  // Ajouter une tâche
  const handleAddTask = () => {
    if (!newTask.trim()) return;
    
    axios.post("http://localhost:5000/tasks", { title: newTask })
      .then(res => {
        setTasks([...tasks, res.data]);
        setNewTask("");
      });
  };

  return (
    <div>
      <h1>Liste des tâches</h1>

      <input 
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Ajouter une tâche"
      />

      <button onClick={handleAddTask}>Ajouter</button>

      <ul>
        {tasks.map((task) => (
          <li key={task._id}>{task.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
