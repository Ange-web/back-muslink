require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

app.use(cors());
app.use(bodyParser.json());

// Routes (à décommenter quand tu en crées)
// const userRoutes = require('./routes/userRoutes');
// const productRoutes = require('./routes/productRoutes');
// app.use('/api/users', userRoutes);
// app.use('/api/products', productRoutes);

app.get('/', (req, res) => {
  res.json({ message: '🎵 Muslink API is running!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
