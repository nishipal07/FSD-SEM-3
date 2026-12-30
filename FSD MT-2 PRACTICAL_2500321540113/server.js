const mongoose = require("mongoose");
const express = require('express');
const path = require('path');

const app = express();
mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));
const publicDirectory = path.join(__dirname, 'public');
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.sendFile(path.join(publicDirectory, 'index.html'));
});

app.get('/about', (req, res) => {
    res.sendFile(path.join(publicDirectory, 'about.html'));
});

app.get('/contact', (req, res) => {
    res.sendFile(path.join(publicDirectory, 'contact.html'));
});

app.use(express.static(publicDirectory));

app.use((req, res) => {
    res.status(404).send('Page not found');
});

const server = app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});

server.on('close', () => {
    console.log('Server closed');
});
