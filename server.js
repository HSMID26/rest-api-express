require('dotenv').config();
const express = require('express');
const cors = require('cors');

const userRoutes = require('./routes/userRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', userRoutes);

app.get('/', (req, res) => {
  res.send('REST API berjalan 🚀');
});

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server running di port ${PORT}`);
});