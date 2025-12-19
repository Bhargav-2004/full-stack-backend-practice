const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;
const mongoose = require('mongoose');
const authRoutes = require('./routes/AuthRoutes');
const userRoutes = require('./routes/UserRoutes');
const followRoutes = require('./routes/FollowRoutes');
const postRoutes = require('./routes/PostRoutes');
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://localhost:27017/fullstackdb')
.then(() => {
    console.log("connected to MongoDB");
})
.catch(err => {
    console.error("MongoDB connection erros: ", err);
});

app.get('/', async (req, res) => {
    console.log("hello1");
    await delay(3000);
    console.log("hello3");
    res.send('welcome to the Full stack app backend');
});

app.get('/i', (req, res) => {
    console.log("hello2");
    res.send('welcome');
});
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/follow', followRoutes);
app.use('/api/post', postRoutes);

app.listen(port, () => {
    console.log(`server listening at http://localhost:${port}`);
});
