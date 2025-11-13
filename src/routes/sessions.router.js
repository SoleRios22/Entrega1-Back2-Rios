import { Router } from 'express';
import userModel from '../models/user.model.js';
import { createHash, isValidPassword } from '../utils/bcrypt.js';
import { generateToken } from '../config/jwt.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = Router();

// --- Rutas de vistas ---
router.get('/register', (req, res) => res.render('register', { title: 'Registro' }));
router.get('/login', (req, res) => res.render('login', { title: 'Login' }));

// --- Registro ---
router.post('/register', async (req, res) => {
  try {
    const { first_name, last_name, email, age, password } = req.body;
    const exists = await userModel.findOne({ email });
    if (exists) return res.status(400).send({ status: 'error', message: 'El usuario ya existe' });

    const hashedPassword = createHash(password);
    const newUser = await userModel.create({
      first_name,
      last_name,
      email,
      age,
      password: hashedPassword,
    });

    res.redirect('/api/sessions/login');
  } catch (error) {
    res.status(500).send({ error: 'Error al registrar usuario', message: error.message });
  }
});

// --- Login ---
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (!user || !isValidPassword(user, password)) {
      return res.status(401).send({ error: 'Credenciales inválidas' });
    }

    const token = generateToken(user);
    res.send({ status: 'success', message: 'Login exitoso', token });
  } catch (error) {
    res.status(500).send({ error: 'Error en el login', message: error.message });
  }
});

// --- Current (protegid@) ---
router.get('/current', authMiddleware, async (req, res) => {
  const user = await userModel.findById(req.user.id).lean();
  res.render('current', { title: 'Usuario Actual', user });
});

export default router;
