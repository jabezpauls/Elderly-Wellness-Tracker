const express = require('express');
const router = express.Router();
const {
  createCheckIn,
  getMyCheckIns,
  getCheckIn,
  updateCheckIn,
  deleteCheckIn
} = require('../controllers/healthController');
const { protect } = require('../middleware/auth');

router.route('/checkin')
  .post(protect, createCheckIn);

router.route('/checkins')
  .get(protect, getMyCheckIns);

router.route('/checkin/:id')
  .get(protect, getCheckIn)
  .put(protect, updateCheckIn)
  .delete(protect, deleteCheckIn);

module.exports = router;