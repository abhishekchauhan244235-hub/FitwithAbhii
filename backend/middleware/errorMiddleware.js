export const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

export const errorHandler = (err, req, res, _next) => {
  const statusCode = err.statusCode || (res.statusCode && res.statusCode !== 200 ? res.statusCode : 500);

  if (process.env.NODE_ENV !== "production") {
    console.error(`[API Error] ${statusCode} - ${err.message}`);
  }

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal server error",
    ...(err.errors ? { errors: err.errors } : {}),
    ...(process.env.NODE_ENV !== "production" && statusCode === 500 ? { stack: err.stack } : {}),
  });
};
