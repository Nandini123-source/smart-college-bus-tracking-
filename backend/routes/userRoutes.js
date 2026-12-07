const router = require('express').Router();
const c = require('../controllers/userController');
const { auth, allow } = require('../middleware/auth');
router.get('/', auth, allow('admin'), c.list);
router.post('/', auth, allow('admin'), c.create);
module.exports = router;
