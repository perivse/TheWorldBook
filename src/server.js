const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const pageRoutes = require('./routes/pages');

const app = express();
app.use(cors());
app.use(express.json());

// Rutas
app.use('/auth', authRoutes);
app.use('/pages', pageRoutes);

// Servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
