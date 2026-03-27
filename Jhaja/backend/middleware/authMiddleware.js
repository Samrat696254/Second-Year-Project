const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  if (!req.headers.authorization || !req.headers.authorization.startsWith('Bearer')) {
    console.warn('[AuthMiddleware] No token found in request');
    return res.status(401).json({ message: 'Not authorized, no token' });
  }
  try {
    const token = req.headers.authorization.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    console.log(`[AuthMiddleware] Token verified for user: ${decoded.id}`);
    return next();
  } catch (error) {
    console.error('[AuthMiddleware] Token verification failed:', error.message);
    return res.status(401).json({ message: 'Not authorized, token failed' });
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ success: false, message: `Not authorized to access this route` });
    }
    next();
  };
};

module.exports = { protect, authorize };
