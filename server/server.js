const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Connexion MongoDB
mongoose.connect("mongodb://localhost:27017/todoApp")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("Erreur MongoDB:", err));


// Import du modèle
const Task = require('./models/Task');

// Route GET : récupérer toutes les tâches
app.get('/tasks', async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

// Route POST : ajouter une tâche
app.post('/tasks', async (req, res) => {
    const task = new Task({ title: req.body.title });
    await task.save();
    res.json(task);
});

// Lancer serveur
app.listen(5000, () => {
    console.log("Backend running on port 5000");
});
