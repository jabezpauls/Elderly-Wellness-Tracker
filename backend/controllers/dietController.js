const DietPlan = require('../models/DietPlan');

// @desc    Get all diet plans
// @route   GET /api/diet-plans
// @access  Private
const getDietPlans = async (req, res, next) => {
  try {
    const { mealType, suitableFor } = req.query;
    const query = { isActive: true };

    if (mealType) {
      query.mealType = mealType;
    }

    if (suitableFor) {
      query.suitableFor = { $in: [suitableFor] };
    }

    const dietPlans = await DietPlan.find(query).sort({ mealType: 1 });

    res.status(200).json({
      success: true,
      count: dietPlans.length,
      data: dietPlans
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get personalized diet plans
// @route   GET /api/diet-plans/personalized
// @access  Private
const getPersonalizedDietPlans = async (req, res, next) => {
  try {
    const user = req.user;
    const query = { isActive: true };

    // Filter based on user's chronic conditions
    if (user.chronicConditions && user.chronicConditions.length > 0) {
      query.suitableFor = { 
        $in: [...user.chronicConditions, 'General'] 
      };
    }

    // Filter based on dietary preferences
    if (user.dietaryPreferences && user.dietaryPreferences.length > 0) {
      query.dietaryTags = { 
        $in: user.dietaryPreferences 
      };
    }

    const dietPlans = await DietPlan.find(query).sort({ mealType: 1 });

    res.status(200).json({
      success: true,
      count: dietPlans.length,
      data: dietPlans
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single diet plan
// @route   GET /api/diet-plans/:id
// @access  Private
const getDietPlan = async (req, res, next) => {
  try {
    const dietPlan = await DietPlan.findById(req.params.id);

    if (!dietPlan) {
      return res.status(404).json({
        success: false,
        message: 'Diet plan not found'
      });
    }

    res.status(200).json({
      success: true,
      data: dietPlan
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create diet plan (Admin only)
// @route   POST /api/diet-plans
// @access  Private/Admin
const createDietPlan = async (req, res, next) => {
  try {
    const dietPlan = await DietPlan.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Diet plan created successfully',
      data: dietPlan
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update diet plan (Admin only)
// @route   PUT /api/diet-plans/:id
// @access  Private/Admin
const updateDietPlan = async (req, res, next) => {
  try {
    const dietPlan = await DietPlan.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!dietPlan) {
      return res.status(404).json({
        success: false,
        message: 'Diet plan not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Diet plan updated successfully',
      data: dietPlan
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete diet plan (Admin only)
// @route   DELETE /api/diet-plans/:id
// @access  Private/Admin
const deleteDietPlan = async (req, res, next) => {
  try {
    const dietPlan = await DietPlan.findById(req.params.id);

    if (!dietPlan) {
      return res.status(404).json({
        success: false,
        message: 'Diet plan not found'
      });
    }

    await dietPlan.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Diet plan deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDietPlans,
  getPersonalizedDietPlans,
  getDietPlan,
  createDietPlan,
  updateDietPlan,
  deleteDietPlan
};