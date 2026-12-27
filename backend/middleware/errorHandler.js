function errorHandler(err, req, res, _next) {
  console.error(`[API Error] ${req.method} ${req.originalUrl}:`, err.message);

  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ error: messages[0] || 'Validation failed.', details: messages });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid identifier format.' });
  }

  if (err.code === 11000) {
    return res.status(409).json({ error: 'A record with this value already exists.' });
  }

  if (err.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Uploaded payload is too large. Please use a smaller image.' });
  }

  return res.status(err.statusCode || 500).json({
    error: err.statusCode && err.statusCode < 500 ? err.message : 'Internal server error.',
  });
}

module.exports = errorHandler;
