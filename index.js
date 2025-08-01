require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const postulanteRoutes = require('./routes/postulanteRoutes');
const procesoContratacionRoutes = require('./routes/procesoContratacionRoutes');
const jafRoutes = require('./routes/jafRoutes');
const asesoriaLegalRoutes = require('./routes/asesoriaLegalRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/postulante', postulanteRoutes);
app.use('/api/procesoContratacion', procesoContratacionRoutes);
app.use('/api/jaf', jafRoutes);
app.use('/api/asesoriaLegal', asesoriaLegalRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
