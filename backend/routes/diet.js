const express = require('express');
const router = express.Router();
const {
  getDietPlans,
  getPersonalizedDietPlans,
  getDietPlan,
  createDietPlan,
  updateDietPlan,
  deleteDietPlan
} = require('../controllers/dietController');
const { protect, authorize } = require('../middleware/auth');

router.route('/')
  .get(protect, getDietPlans)
  .post(protect, authorize('admin'), createDietPlan);

router.get('/personalized', protect, getPersonalizedDietPlans);

router.route('/:id')
  .get(protect, getDietPlan)
  .put(protect, authorize('admin'), updateDietPlan)
  .delete(protect, authorize('admin'), deleteDietPlan);

module.exports = router;