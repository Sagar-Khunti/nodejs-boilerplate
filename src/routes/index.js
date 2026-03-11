const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'Welcome to the API' });
});

router.get('/users', (req, res) => {
  res.json({
    users: [
      { id: 1, name: 'User One' },
      { id: 2, name: 'User Two' },
    ],
  });
});

module.exports = router;
