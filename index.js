require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json());


app.use(express.static(path.join(__dirname, 'public')));


app.get('/', (req, res) => {
  res.send('My Week 2 API');
});


app.post('/user', (req, res) => {
  const { name, email } = req.body;

  
  if (!name || !email) {
    return res.status(400).json({ 
      error: 'Bad Request', 
      message: 'Both name and email are required fields.' 
    });
  }

  res.send(`Hello, ${name}!`);
});


app.get('/user/:id', (req, res) => {
  const userId = req.params.id;
  res.send(`User ${userId} profile.`);
});


app.use((req, res) => {
  res.status(404).send('Page Not Found');
});


app.listen(PORT, () => {
  console.log(`Server running smoothly on port ${PORT}`);
});
