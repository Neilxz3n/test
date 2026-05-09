const express = require('express');
const router = express.Router();
const claimController = require('../controllers/claimController');
const { verifyToken, requireRole } = require('../middleware/auth');

router.post('/', verifyToken, claimController.create);
router.get('/', verifyToken, requireRole('admin'), claimController.getAll);
router.get('/my', verifyToken, claimController.getMyClaims);
router.put('/:id/approve', verifyToken, requireRole('admin'), claimController.approve);
router.put('/:id/reject', verifyToken, requireRole('admin'), claimController.reject);

module.exports = router;
