const express = require('express');
const protect = require('../middleware/auth');
const controller = require('../controllers/medicineController');

const router = express.Router();

router.use(protect); // every route below needs a logged-in user

router.get('/', controller.getMedicines);
router.post('/', controller.createMedicine);
router.get('/:id', controller.getMedicine);
router.put('/:id', controller.updateMedicine);
router.patch('/:id/taken', controller.markTaken);
router.delete('/:id', controller.deleteMedicine);

module.exports = router;
