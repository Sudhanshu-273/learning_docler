import express from 'express';
const app = express();

// GET route
app.get('/hello', (req, res) => {
    res.json({ message: 'Hello from your Express server!' });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
