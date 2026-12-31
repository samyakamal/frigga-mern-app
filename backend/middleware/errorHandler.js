const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  // Log the error for debugging (in production would use a logger)
  console.error(err);

  // Mongoose ValidationError
  if (error.name === 'ValidationError') {
    const message = Object.values(error.errors)
      .map(val => val.message)
      .join(', ');
    return res.status(400).json({
      success: false,
      message,
    });
  }

  // Mongoose CastError (invalid ObjectId, etc.)
  if (error.name === 'CastError') {
    return res.status(404).json({
      success: false,
      message: `Resource not found with id ${error.value}`,
    });
  }

  // Duplicate field error (e.g., duplicate URL)
  if (error.code === 11000) {
    return res.status(409).json({
      success: false,
      message: 'Duplicate field value entered',
    });
  }

  // Default: send error status code and message
  return res.status(error.status || 500).json({
    success: false,
    message: error.message || 'Internal Server Error',
  });
};

module.exports = errorHandler;