const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ success: false, message: 'Access Denied. No Token Provided.' });
    }

    const decoded = jwt.verify(token, process.env.jwt);
    req.user = decoded; 
    next();
  } catch (err) {
    return res.status(403).json({ success: false, message: 'Invalid or Expired Token' });
  }
};

module.exports = authMiddleware;
