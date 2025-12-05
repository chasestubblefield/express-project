// Import the Express framework
const express = require('express');
// Create an Express application instance
const app = express();
// Define the port the server will listen on
const port = 3000;

// Define a route that responds with JSON data
app.get('/data', (req, res) => {
  // Create a JavaScript object to send as JSON
  const data = {
    message: "Hello from the Express server!",
    timestamp: new Date().toISOString(),
    items: [
      { id: 1, name: "Item A" },
      { id: 2, name: "Item B" },
      { id: 3, name: "Item C" }
    ]
  };

  // Send the JSON object as a response
  res.json(data);
});

// Start the server and listen for incoming requests
app.listen(port, () => {
  console.log(`Express server listening at http://localhost:${port}`);
});

process.on('SIGTERM', process.exit);
process.on('SIGINT', process.exit);
