const express = require('express');
const router = express.Router();
const {
  getExercisePlans,
  getPersonalizedExercisePlans,
  getExercisePlan,
  createExercisePlan,
  updateExercisePlan,
  deleteExercisePlan
} = require('../controllers/exerciseController');
const { protect, authorize } = require('../middleware/auth');

router.route('/')
  .get(protect, getExercisePlans)
  .post(protect, authorize('admin'), createExercisePlan);

router.get('/personalized', protect, getPersonalizedExercisePlans);

router.route('/:id')
  .get(protect, getExercisePlan)
  .put(protect, authorize('admin'), updateExercisePlan)
  .delete(protect, authorize('admin'), deleteExercisePlan);

module.exports = router;