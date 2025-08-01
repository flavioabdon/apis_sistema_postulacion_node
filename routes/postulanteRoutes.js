const express = require('express');
const { authenticate, authorize } = require('../middlewares/authMiddleware');
const {
  getAllPostulantes,
  getAllDescartados,
  getPostulanteById,
  setSeleccionado,
  setDescartado
} = require('../controllers/postulanteController');

const router = express.Router();

router.use(authenticate);

router.get('/getAllPostulante', authorize(['admin', 'user']), getAllPostulantes);
router.get('/getAllDescartado', authorize(['admin', 'user']), getAllDescartados);
router.get('/getPostulanteId/:id', authorize(['admin', 'user']), getPostulanteById);
router.post('/setSeleccionado', authorize(['admin', 'user']), setSeleccionado);
router.post('/setDescartado', authorize(['admin', 'user']), setDescartado);

module.exports = router;