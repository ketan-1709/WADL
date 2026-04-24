const express = require('express');
const path = require('path');
const app = express();

// The port is provided by AWS environment or defaults to 3000 for local testing
const PORT = process.env.PORT || 3000;

// Tell Express to serve all static files (html, css, js, images) from the current directory
app.use(express.static(path.join(__dirname, '/')));

// Default route to serve your Home Page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log('Press Ctrl+C to stop.');
});