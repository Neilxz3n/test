const express = require('express');
const router = express.Router();
const foundItemController = require('../controllers/foundItemController');
const { verifyToken } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', foundItemController.getAll);
router.get('/my', verifyToken, foundItemController.getMyItems);
router.get('/:id', foundItemController.getById);
router.post('/', verifyToken, upload.single('image'), foundItemController.create);
router.put('/:id', verifyToken, foundItemController.update);
router.delete('/:id', verifyToken, foundItemController.remove);

module.exports = router;
