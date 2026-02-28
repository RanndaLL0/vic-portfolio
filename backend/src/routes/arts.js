import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs';
import { getAll, getOne, runQuery, saveDatabase } from '../database/init.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

// Configuração do Multer para upload de imagens
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../../uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${uuidv4()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (extname && mimetype) {
      return cb(null, true);
    }
    cb(new Error('Apenas imagens são permitidas!'));
  },
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB
});

// Listar todas as artes
router.get('/', (req, res) => {
  try {
    const { limit = 50, offset = 0, search } = req.query;
    
    let query = 'SELECT * FROM arts';
    const params = [];
    
    if (search) {
      query += ' WHERE title LIKE ? OR description LIKE ? OR tags LIKE ?';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm);
    }
    
    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(Number(limit), Number(offset));
    
    const arts = getAll(query, params);
    
    // Parsear tags JSON
    const artsWithParsedTags = arts.map(art => ({
      ...art,
      tags: art.tags ? JSON.parse(art.tags) : []
    }));
    
    res.json(artsWithParsedTags);
  } catch (error) {
    console.error('Erro ao listar artes:', error);
    res.status(500).json({ error: 'Erro ao listar artes' });
  }
});

// Obter uma arte específica
router.get('/:id', (req, res) => {
  try {
    const art = getOne('SELECT * FROM arts WHERE id = ?', [req.params.id]);
    
    if (!art) {
      return res.status(404).json({ error: 'Arte não encontrada' });
    }
    
    art.tags = art.tags ? JSON.parse(art.tags) : [];
    res.json(art);
  } catch (error) {
    console.error('Erro ao buscar arte:', error);
    res.status(500).json({ error: 'Erro ao buscar arte' });
  }
});

// Criar nova arte
router.post('/', upload.single('image'), (req, res) => {
  try {
    const { title, description, tags, width, height } = req.body;
    
    if (!req.file) {
      return res.status(400).json({ error: 'Imagem é obrigatória' });
    }
    
    const id = uuidv4();
    const image_url = `/uploads/${req.file.filename}`;
    const tagsJson = tags ? JSON.stringify(Array.isArray(tags) ? tags : tags.split(',').map(t => t.trim())) : '[]';
    const now = new Date().toISOString();
    
    runQuery(`
      INSERT INTO arts (id, title, description, image_url, width, height, tags, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [id, title || 'Sem título', description || '', image_url, width || null, height || null, tagsJson, now, now]);
    
    const newArt = getOne('SELECT * FROM arts WHERE id = ?', [id]);
    newArt.tags = JSON.parse(newArt.tags);
    
    res.status(201).json(newArt);
  } catch (error) {
    console.error('Erro ao criar arte:', error);
    res.status(500).json({ error: 'Erro ao criar arte' });
  }
});

// Atualizar arte
router.put('/:id', (req, res) => {
  try {
    const { title, description, tags } = req.body;
    const { id } = req.params;
    
    const existing = getOne('SELECT * FROM arts WHERE id = ?', [id]);
    if (!existing) {
      return res.status(404).json({ error: 'Arte não encontrada' });
    }
    
    const tagsJson = tags ? JSON.stringify(Array.isArray(tags) ? tags : tags.split(',').map(t => t.trim())) : existing.tags;
    const now = new Date().toISOString();
    
    runQuery(`
      UPDATE arts 
      SET title = ?, description = ?, tags = ?, updated_at = ?
      WHERE id = ?
    `, [title || existing.title, description ?? existing.description, tagsJson, now, id]);
    
    const updated = getOne('SELECT * FROM arts WHERE id = ?', [id]);
    updated.tags = JSON.parse(updated.tags);
    
    res.json(updated);
  } catch (error) {
    console.error('Erro ao atualizar arte:', error);
    res.status(500).json({ error: 'Erro ao atualizar arte' });
  }
});

// Deletar arte
router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;
    
    const art = getOne('SELECT * FROM arts WHERE id = ?', [id]);
    if (!art) {
      return res.status(404).json({ error: 'Arte não encontrada' });
    }
    
    // Deletar arquivo de imagem
    const imagePath = path.join(__dirname, '../../', art.image_url);
    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }
    
    // Deletar do banco
    runQuery('DELETE FROM arts WHERE id = ?', [id]);
    
    res.json({ message: 'Arte deletada com sucesso' });
  } catch (error) {
    console.error('Erro ao deletar arte:', error);
    res.status(500).json({ error: 'Erro ao deletar arte' });
  }
});

export default router;
