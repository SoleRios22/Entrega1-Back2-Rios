import jwt from 'jsonwebtoken';

const SECRET_KEY = 'secretSole123'; // En producción usar variables de entorno

export const generateToken = (user) => {
  return jwt.sign(
    { user: { id: user._id, email: user.email, role: user.role } },
    SECRET_KEY,
    { expiresIn: '24h' }
  );
};

export const verifyToken = (token) => jwt.verify(token, SECRET_KEY);
