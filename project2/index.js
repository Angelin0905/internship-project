const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

const users = [];

function validateUser(data) {
  if (!data || typeof data !== 'object') {
    return 'Request body must be a JSON object.';
  }

  const { name, email, age } = data;

  if (typeof name !== 'string' || name.trim().length === 0) {
    return 'The "name" field is required and must be a non-empty string.';
  }

  if (typeof email !== 'string' || email.trim().length === 0) {
    return 'The "email" field is required and must be a non-empty string.';
  }

  const ageNumber = Number(age);
  if (!Number.isInteger(ageNumber) || ageNumber <= 0) {
    return 'The "age" field is required and must be an integer greater than zero.';
  }

  return null;
}

app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Backend API is running.',
    endpoints: [
      { method: 'GET', path: '/' },
      { method: 'GET', path: '/users' },
      { method: 'POST', path: '/users' }
    ]
  });
});

app.get('/users', (req, res) => {
  res.json({
    count: users.length,
    users
  });
});

app.post('/users', (req, res) => {
  const error = validateUser(req.body);
  if (error) {
    return res.status(400).json({
      error: true,
      message: error
    });
  }

  const user = {
    id: users.length + 1,
    name: req.body.name.trim(),
    email: req.body.email.trim(),
    age: Number(req.body.age)
  };

  users.push(user);

  res.status(201).json({
    message: 'User created successfully.',
    user
  });
});

app.use((req, res) => {
  res.status(404).json({
    error: true,
    message: 'Endpoint not found.'
  });
});

app.listen(port, () => {
  console.log(`Backend API listening on http://localhost:${port}`);
});
