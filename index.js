const express = require('express');
const app = express();

const PORT = 8080;

app.get('/health', (req, res) => {
  res.status(200).json({ status: "OK" });
});
app.get('/', (req, res) => {
  res.status(200).json({ message: "Node.js Application Setup & Git Integration" });
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});