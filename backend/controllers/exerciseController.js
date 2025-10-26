const ExercisePlan = require('../models/ExercisePlan');

// @desc    Get all exercise plans
// @route   GET /api/exercise-plans
// @access  Private
const getExercisePlans = async (req, res, next) => {
  try {
    const { difficulty, mobilityLevel } = req.query;
    const query = { isActive: true };

    if (difficulty) {
      query.difficulty = difficulty;
    }

    if (mobilityLevel) {
      query.mobilityLevel = mobilityLevel;
    }

    const exercisePlans = await ExercisePlan.find(query).sort({ difficulty: 1 });

    res.status(200).json({
      success: true,
      count: exercisePlans.length,
      data: exercisePlans
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get personalized exercise plans
// @route   GET /api/exercise-plans/personalized
// @access  Private
const getPersonalizedExercisePlans = async (req, res, next) => {
  try {
    const user = req.user;
    const query = { isActive: true };

    // Filter based on user's mobility level
    if (user.mobilityLevel) {
      const mobilityMap = {
        'Low': ['Low', 'Low to Moderate'],
        'Moderate': ['Low to Moderate', 'Moderate', 'Moderate to High'],
        'High': ['Moderate', 'Moderate to High', 'High']
      };
      
      query.mobilityLevel = { 
        $in: mobilityMap[user.mobilityLevel] || ['Moderate'] 
      };
    }

    // Filter based on user's chronic conditions
    if (user.chronicConditions && user.chronicConditions.length > 0) {
      query.suitableFor = { 
        $in: [...user.chronicConditions, 'General'] 
      };
    }

    const exercisePlans = await ExercisePlan.find(query).sort({ difficulty: 1 });

    res.status(200).json({
      success: true,
      count: exercisePlans.length,
      data: exercisePlans
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single exercise plan
// @route   GET /api/exercise-plans/:id
// @access  Private
const getExercisePlan = async (req, res, next) => {
  try {
    const exercisePlan = await ExercisePlan.findById(req.params.id);

    if (!exercisePlan) {
      return res.status(404).json({
        success: false,
        message: 'Exercise plan not found'
      });
    }

    res.status(200).json({
      success: true,
      data: exercisePlan
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create exercise plan (Admin only)
// @route   POST /api/exercise-plans
// @access  Private/Admin
const createExercisePlan = async (req, res, next) => {
  try {
    const exercisePlan = await ExercisePlan.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Exercise plan created successfully',
      data: exercisePlan
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update exercise plan (Admin only)
// @route   PUT /api/exercise-plans/:id
// @access  Private/Admin
const updateExercisePlan = async (req, res, next) => {
  try {
    const exercisePlan = await ExercisePlan.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!exercisePlan) {
      return res.status(404).json({
        success: false,
        message: 'Exercise plan not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Exercise plan updated successfully',
      data: exercisePlan
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete exercise plan (Admin only)
// @route   DELETE /api/exercise-plans/:id
// @access  Private/Admin
const deleteExercisePlan = async (req, res, next) => {
  try {
    const exercisePlan = await ExercisePlan.findById(req.params.id);

    if (!exercisePlan) {
      return res.status(404).json({
        success: false,
        message: 'Exercise plan not found'
      });
    }

    await exercisePlan.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Exercise plan deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getExercisePlans,
  getPersonalizedExercisePlans,
  getExercisePlan,
  createExercisePlan,
  updateExercisePlan,
  deleteExercisePlan
};