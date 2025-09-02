import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import imageRoutes from './routes/imageRoutes';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware de seguridad
app.use(helmet());

// Middleware de CORS
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));

// Middleware de logging
app.use(morgan('combined'));

// Middleware para parsear JSON
app.use(express.json());

// Middleware para parsear URL-encoded
app.use(express.urlencoded({ extended: true }));

// Rutas de la API
app.use('/api/pokemon', imageRoutes);

// Ruta de salud
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'Pokemon BFF'
  });
});

// Middleware de manejo de errores
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    error: 'Error interno del servidor'
  });
});

// Middleware para rutas no encontradas
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Ruta no encontrada'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 BFF de Pokémon ejecutándose en http://localhost:${PORT}`);
  console.log(`⚡ API de Pokémon disponible en http://localhost:${PORT}/api/pokemon`);
  console.log(`💚 Health check en http://localhost:${PORT}/health`);
});
