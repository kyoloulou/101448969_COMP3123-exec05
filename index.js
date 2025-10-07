// Import dependencies
const express = require('express');
const path = require('path');
const userRouter = require('./routes/users');
const app = express();

// Middleware to parse JSON body
app.use(express.json());

// ✅ Mount router with proper leading slash
app.use('/api/v1/user', userRouter);

/*
- Serve home.html page on /home route
*/
app.get('/home', (req, res) => {
  res.sendFile(path.join(__dirname, 'home.html'));
});

/*
- Error handling middleware for 500 errors
*/
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Server Error');
});

// Dynamic port binding (useful for deployment)
const PORT = process.env.PORT || 8081;
app.listen(PORT, () => {
  console.log(`Web Server is listening at port ${PORT}`);
});
