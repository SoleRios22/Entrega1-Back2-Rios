import { verifyToken } from '../config/jwt.js';

export const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization || req.query.token;

  if (!authHeader) {
    return res.status(401).send({ error: 'No se proporcionó token' });
  }

  const token = authHeader.split(' ')[1] || authHeader;

  try {
    const decoded = verifyToken(token);
    req.user = decoded.user;
    next();
  } catch (error) {
    return res.status(403).send({ error: 'Token inválido o expirado' });
  }
};
