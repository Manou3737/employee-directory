const express = require('express');
const app = express();
const port = 80;

app.get('/', (req, res) => {
  res.send(`
    <h1>Welcome to the Employee Directory</h1>
    <p>No data yet.</p>
  `);
});

app.listen(port, () => {
  console.log(`App is running on port ${port}`);
});
