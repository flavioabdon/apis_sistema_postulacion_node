const express = require('express');
const { authenticate, authorize } = require('../middlewares/authMiddleware');
const {
  getAllAdjudicados,
  getAdjudicadoById,
  getConContrato,
  setPDSE
} = require('../controllers/asesoriaLegalController');

const router = express.Router();

router.use(authenticate);

router.get('/getAllAdjudicado', authorize(['admin', 'user']), getAllAdjudicados);
router.get('/getAdjudicadoId/:id', authorize(['admin', 'user']), getAdjudicadoById);
router.get('/getConContrato', authorize(['admin', 'user']), getConContrato);
router.put('/setPDSE/:id', authorize(['admin']), setPDSE);

module.exports = router;