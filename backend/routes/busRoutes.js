const router = require('express').Router();
const c = require('../controllers/busController');
const { auth, allow } = require('../middleware/auth');
router.get('/', auth, c.list);
router.post('/', auth, allow('admin'), c.create);
router.put('/:id', auth, allow('admin'), c.update);
router.delete('/:id', auth, allow('admin'), c.remove);
module.exports = router;
