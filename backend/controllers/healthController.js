const HealthCheckIn = require('../models/HealthCheckIn');

// @desc    Create health check-in
// @route   POST /api/health/checkin
// @access  Private
const createCheckIn = async (req, res, next) => {
  try {
    req.body.user = req.user.id;

    const checkIn = await HealthCheckIn.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Health check-in recorded successfully',
      data: checkIn
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all check-ins for logged in user
// @route   GET /api/health/checkins
// @access  Private
const getMyCheckIns = async (req, res, next) => {
  try {
    const checkIns = await HealthCheckIn.find({ user: req.user.id })
      .sort({ date: -1 })
      .limit(30); // Last 30 check-ins

    res.status(200).json({
      success: true,
      count: checkIns.length,
      data: checkIns
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single check-in
// @route   GET /api/health/checkin/:id
// @access  Private
const getCheckIn = async (req, res, next) => {
  try {
    const checkIn = await HealthCheckIn.findById(req.params.id);

    if (!checkIn) {
      return res.status(404).json({
        success: false,
        message: 'Check-in not found'
      });
    }

    // Make sure user owns the check-in
    if (checkIn.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this check-in'
      });
    }

    res.status(200).json({
      success: true,
      data: checkIn
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update check-in
// @route   PUT /api/health/checkin/:id
// @access  Private
const updateCheckIn = async (req, res, next) => {
  try {
    let checkIn = await HealthCheckIn.findById(req.params.id);

    if (!checkIn) {
      return res.status(404).json({
        success: false,
        message: 'Check-in not found'
      });
    }

    // Make sure user owns the check-in
    if (checkIn.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this check-in'
      });
    }

    checkIn = await HealthCheckIn.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    res.status(200).json({
      success: true,
      message: 'Check-in updated successfully',
      data: checkIn
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete check-in
// @route   DELETE /api/health/checkin/:id
// @access  Private
const deleteCheckIn = async (req, res, next) => {
  try {
    const checkIn = await HealthCheckIn.findById(req.params.id);

    if (!checkIn) {
      return res.status(404).json({
        success: false,
        message: 'Check-in not found'
      });
    }

    // Make sure user owns the check-in
    if (checkIn.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this check-in'
      });
    }

    await checkIn.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Check-in deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createCheckIn,
  getMyCheckIns,
  getCheckIn,
  updateCheckIn,
  deleteCheckIn
};