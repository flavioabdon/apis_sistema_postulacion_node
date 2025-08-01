const express = require('express');
const { authenticate, authorize } = require('../middlewares/authMiddleware');
const {
  getAllProcesos,
  setNuevoProceso,
  updateProceso
} = require('../controllers/procesoContratacionController');

const router = express.Router();

router.use(authenticate);

router.get('/getAllProcesoContratacion', authorize(['admin', 'user']), getAllProcesos);
router.post('/setNuevoProcesoContratacion', authorize(['admin']), setNuevoProceso);
router.put('/setActualizarProcesoContratacion/:id', authorize(['admin']), updateProceso);

module.exports = router;