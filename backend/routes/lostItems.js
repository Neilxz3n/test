const express = require('express');
const router = express.Router();
const lostItemController = require('../controllers/lostItemController');
const { verifyToken } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', lostItemController.getAll);
router.get('/my', verifyToken, lostItemController.getMyItems);
router.get('/:id', lostItemController.getById);
router.post('/', verifyToken, upload.single('image'), lostItemController.create);
router.put('/:id', verifyToken, lostItemController.update);
router.delete('/:id', verifyToken, lostItemController.remove);

module.exports = router;
