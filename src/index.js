import express from 'express';
import create from './query/create-tables.js';
import insert from './query/insert.js';
import select from './query/select.js';
import path from "path";
import cors from 'cors'


const app = express();
const PORT = 3000;


// Middleware
const publicPath = path.resolve('.', 'public');
app.use(cors({
    origin: '*',
}))
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(publicPath))

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(publicPath, 'index.html'));
});

app.post("/login", (req, res) => {
    const { username, password } = req.body;
    if(!username || !password) {
        res.status(400).json({ message: "Username and password are required" });
        return;
    }
    const result = select.verifyAdmin(username, password);
    res.json(result);
})

app.post('/api/users', (req, res) => {
  const { name } = req.body;
  res.json({ message: `User ${name} created!` });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

// Start server
app.listen(PORT, () => {
    // insert.createAdmin('abc', 'abc@123')
  console.log(`Server running on http://localhost:${PORT}`);
});