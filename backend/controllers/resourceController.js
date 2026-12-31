const Resource = require('../models/Resource');

// Get all resources with optional search and filters
exports.getAllResources = async (req, res, next) => {
  try {
    const { search, status, environment } = req.query;

    const query = {};

    // Search by name
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    // Filter by status
    if (status) {
      query.status = status;
    }

    // Filter by environment
    if (environment) {
      query.environment = environment;
    }

    const resources = await Resource.find(query).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: resources.length,
      data: resources
    });
  } catch (error) {
    return next(error);
  }
};

// Get resource by ID
exports.getResourceById = async (req, res, next) => {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({
        success: false,
        message: `Resource not found with id ${req.params.id}`
      });
    }

    return res.status(200).json({
      success: true,
      data: resource
    });
  } catch (error) {
    return next(error);
  }
};

// Create resource
exports.createResource = async (req, res, next) => {
  try {
    const resource = await Resource.create(req.body);

    return res.status(201).json({
      success: true,
      data: resource
    });
  } catch (error) {
    return next(error);
  }
};

// Update resource
exports.updateResource = async (req, res, next) => {
  try {
    const resource = await Resource.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!resource) {
      return res.status(404).json({
        success: false,
        message: `Resource not found with id ${req.params.id}`
      });
    }

    return res.status(200).json({
      success: true,
      data: resource
    });
  } catch (error) {
    return next(error);
  }
};

// Delete resource
exports.deleteResource = async (req, res, next) => {
  try {
    const resource = await Resource.findByIdAndDelete(req.params.id);

    if (!resource) {
      return res.status(404).json({
        success: false,
        message: `Resource not found with id ${req.params.id}`
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Resource deleted successfully'
    });
  } catch (error) {
    return next(error);
  }
};