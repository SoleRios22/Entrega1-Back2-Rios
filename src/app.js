import express from 'express';
import mongoose from 'mongoose';
import { engine } from 'express-handlebars';
import path from 'path';
import { fileURLToPath } from 'url';
import sessionRouter from './routes/sessions.router.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Conexión a MongoDB
mongoose.connect('mongodb+srv://soledadrios38_db_user:504D2oImIGnlN8ep@cluster01.bokkn4b.mongodb.net/ecommerce?retryWrites=true&w=majority&appName=Cluster01', {//poner la mia
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('🟢 Conectado a MongoDB'))
.catch(err => console.error('🔴 Error al conectar MongoDB:', err));

// Configuración de Handlebars
app.engine('hbs', engine({ extname: '.hbs' }));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, '/views'));

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '/public')));

// Rutas
app.get('/', (req, res) => res.render('home', { title: 'Inicio', message: 'Bienvenido a tu ecommerce 🛒' }));
app.use('/api/sessions', sessionRouter);

// Servidor
const PORT = 8080;
app.listen(PORT, () => console.log(`🚀 Servidor funcionando en http://localhost:${PORT}`));
