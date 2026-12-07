const router = require('express').Router();
const c = require('../controllers/trackingController');
const { auth, allow } = require('../middleware/auth');
router.post('/location', auth, allow('driver'), c.update);
router.get('/bus/:busId/latest', auth, c.latest);
router.get('/my-bus', auth, allow('student'), c.myBus);
module.exports = router;
