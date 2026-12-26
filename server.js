const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const gameRoutes = require('./routes/gameRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'Game Library API მუშაობს!' });
});

app.use('/api/auth', authRoutes);
app.use('/api/games', gameRoutes);

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB Atlas-თან კავშირი წარმატებულია');
        app.listen(PORT, () => {
            console.log(`სერვერი გაშვებულია პორტზე: http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('MongoDB-სთან დაკავშირების შეცდომა:', error.message);
    });