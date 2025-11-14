    const express = require('express');
    const app = express();
    const PORT = 3000;

    // Define a route for the root URL
    app.get('/', (req, res) => {
      res.send('<h1>Hello, Express!</h1>');
    });

    // Start the server
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });