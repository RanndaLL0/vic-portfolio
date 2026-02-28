import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

import artsRoutes from './routes/arts.js';
import albumsRoutes from './routes/albums.js';
import { initDatabase } from './database/init.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors());
app.use(express.json());

// Servir arquivos estáticos (imagens)
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Servir frontend em produção
const frontendPath = path.join(__dirname, '../../frontend/dist');
app.use(express.static(frontendPath));

// Rotas
app.use('/api/arts', artsRoutes);
app.use('/api/albums', albumsRoutes);

// Rota de teste
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'API funcionando!' });
});

// SPA fallback - deve vir depois das rotas da API
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

// Inicializar banco e servidor
async function startServer() {
  await initDatabase();
  
  app.listen(PORT, () => {
    console.log(`🎨 Servidor rodando na porta ${PORT}`);
    console.log(`📁 Uploads disponíveis em http://localhost:${PORT}/uploads`);
  });
}

startServer();
