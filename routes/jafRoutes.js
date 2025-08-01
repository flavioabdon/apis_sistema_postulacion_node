const express = require('express');
const { authenticate, authorize } = require('../middlewares/authMiddleware');
const {
  getAllSeleccionados,
  getAllAdjudicados,
  setNuevoRegistroJaf,
  updateRegistro
} = require('../controllers/jafController');

const router = express.Router();

router.use(authenticate);

router.get('/getAllSeleccionados', authorize(['admin', 'user']), getAllSeleccionados);
router.get('/getAllAdjudicados', authorize(['admin', 'user']), getAllAdjudicados);
router.put('/setNuevoRegistroJaf/:id', authorize(['admin']), setNuevoRegistroJaf);
router.put('/updateRegistro/:id', authorize(['admin']), updateRegistro);

module.exports = router;