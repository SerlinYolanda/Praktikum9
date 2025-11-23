const express = require('express');
const app = express();

app.use(express.json()); // <- WAJIB ADA

const userRoutes = require('./routes/user.routes');
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.send('Selamat datang di Server API Praktikum 8');
});

app.listen(8001, () => {
  console.log('Server berjalan di port 8001');
});

const productRoutes = require('./routes/products.routes');
app.use('/api/products', productRoutes);

