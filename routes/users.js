const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();

// Helper function to read user data
function getUserData() {
  const dataPath = path.join(__dirname, '../user.json');
  const jsonData = fs.readFileSync(dataPath, 'utf-8');
  return JSON.parse(jsonData);
}

/*
- Return all details from user.json file as JSON
*/
router.get('/profile', (req, res) => {
  try {
    const user = getUserData();
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Error reading user file' });
  }
});

/*
- /login route to validate username and password from JSON body
*/
router.post('/login', (req, res) => {
  try {
    const { username, password } = req.body;
    const user = getUserData();

    if (username !== user.username) {
      return res.json({
        status: false,
        message: 'User Name is invalid'
      });
    }

    if (password !== user.password) {
      return res.json({
        status: false,
        message: 'Password is invalid'
      });
    }

    return res.json({
      status: true,
      message: 'User Is valid'
    });
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

/*
- /logout route to accept username as query parameter
  Example: GET /api/v1/user/logout?username=bret
*/
router.get('/logout', (req, res) => {
  const username = req.query.username;
  if (!username) {
    return res.send('<b>Username is required to logout</b>');
  }
  res.send(`<b>${username} successfully logged out.</b>`);
});

module.exports = router;
