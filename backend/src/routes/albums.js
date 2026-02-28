import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { getAll, getOne, runQuery } from '../database/init.js';

const router = express.Router();

// Listar todos os álbuns
router.get('/', (req, res) => {
  try {
    const albums = getAll(`
      SELECT a.*, 
        (SELECT COUNT(*) FROM album_arts WHERE album_id = a.id) as art_count
      FROM albums a
      ORDER BY a.created_at DESC
    `);
    
    res.json(albums);
  } catch (error) {
    console.error('Erro ao listar álbuns:', error);
    res.status(500).json({ error: 'Erro ao listar álbuns' });
  }
});

// Obter álbum específico com suas artes
router.get('/:id', (req, res) => {
  try {
    const album = getOne('SELECT * FROM albums WHERE id = ?', [req.params.id]);
    
    if (!album) {
      return res.status(404).json({ error: 'Álbum não encontrado' });
    }
    
    // Buscar artes do álbum
    const arts = getAll(`
      SELECT ar.*, aa.position 
      FROM arts ar
      JOIN album_arts aa ON ar.id = aa.art_id
      WHERE aa.album_id = ?
      ORDER BY aa.position ASC, aa.added_at DESC
    `, [req.params.id]);
    
    // Parsear tags das artes
    const artsWithParsedTags = arts.map(art => ({
      ...art,
      tags: art.tags ? JSON.parse(art.tags) : []
    }));
    
    res.json({ ...album, arts: artsWithParsedTags });
  } catch (error) {
    console.error('Erro ao buscar álbum:', error);
    res.status(500).json({ error: 'Erro ao buscar álbum' });
  }
});

// Criar novo álbum
router.post('/', (req, res) => {
  try {
    const { name, description } = req.body;
    
    if (!name) {
      return res.status(400).json({ error: 'Nome do álbum é obrigatório' });
    }
    
    const id = uuidv4();
    const now = new Date().toISOString();
    
    runQuery(`
      INSERT INTO albums (id, name, description, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?)
    `, [id, name, description || '', now, now]);
    
    const newAlbum = getOne('SELECT * FROM albums WHERE id = ?', [id]);
    
    res.status(201).json(newAlbum);
  } catch (error) {
    console.error('Erro ao criar álbum:', error);
    res.status(500).json({ error: 'Erro ao criar álbum' });
  }
});

// Atualizar álbum
router.put('/:id', (req, res) => {
  try {
    const { name, description, cover_image } = req.body;
    const { id } = req.params;
    
    const existing = getOne('SELECT * FROM albums WHERE id = ?', [id]);
    if (!existing) {
      return res.status(404).json({ error: 'Álbum não encontrado' });
    }
    
    const now = new Date().toISOString();
    
    runQuery(`
      UPDATE albums 
      SET name = ?, description = ?, cover_image = ?, updated_at = ?
      WHERE id = ?
    `, [
      name || existing.name, 
      description ?? existing.description, 
      cover_image ?? existing.cover_image,
      now,
      id
    ]);
    
    const updated = getOne('SELECT * FROM albums WHERE id = ?', [id]);
    
    res.json(updated);
  } catch (error) {
    console.error('Erro ao atualizar álbum:', error);
    res.status(500).json({ error: 'Erro ao atualizar álbum' });
  }
});

// Deletar álbum
router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;
    
    const album = getOne('SELECT * FROM albums WHERE id = ?', [id]);
    if (!album) {
      return res.status(404).json({ error: 'Álbum não encontrado' });
    }
    
    // Deletar relacionamentos e álbum
    runQuery('DELETE FROM album_arts WHERE album_id = ?', [id]);
    runQuery('DELETE FROM albums WHERE id = ?', [id]);
    
    res.json({ message: 'Álbum deletado com sucesso' });
  } catch (error) {
    console.error('Erro ao deletar álbum:', error);
    res.status(500).json({ error: 'Erro ao deletar álbum' });
  }
});

// Adicionar arte ao álbum
router.post('/:id/arts', (req, res) => {
  try {
    const { art_id, position } = req.body;
    const album_id = req.params.id;
    
    // Verificar se álbum existe
    const album = getOne('SELECT * FROM albums WHERE id = ?', [album_id]);
    if (!album) {
      return res.status(404).json({ error: 'Álbum não encontrado' });
    }
    
    // Verificar se arte existe
    const art = getOne('SELECT * FROM arts WHERE id = ?', [art_id]);
    if (!art) {
      return res.status(404).json({ error: 'Arte não encontrada' });
    }
    
    // Verificar se já existe
    const existing = getOne('SELECT * FROM album_arts WHERE album_id = ? AND art_id = ?', [album_id, art_id]);
    if (existing) {
      return res.status(400).json({ error: 'Arte já está no álbum' });
    }
    
    const now = new Date().toISOString();
    
    // Adicionar relação
    runQuery(`
      INSERT INTO album_arts (album_id, art_id, position, added_at)
      VALUES (?, ?, ?, ?)
    `, [album_id, art_id, position || 0, now]);
    
    // Atualizar capa do álbum se for a primeira arte
    if (!album.cover_image) {
      runQuery('UPDATE albums SET cover_image = ? WHERE id = ?', [art.image_url, album_id]);
    }
    
    res.status(201).json({ message: 'Arte adicionada ao álbum' });
  } catch (error) {
    console.error('Erro ao adicionar arte ao álbum:', error);
    res.status(500).json({ error: 'Erro ao adicionar arte ao álbum' });
  }
});

// Remover arte do álbum
router.delete('/:id/arts/:artId', (req, res) => {
  try {
    const { id: album_id, artId: art_id } = req.params;
    
    runQuery('DELETE FROM album_arts WHERE album_id = ? AND art_id = ?', [album_id, art_id]);
    
    res.json({ message: 'Arte removida do álbum' });
  } catch (error) {
    console.error('Erro ao remover arte do álbum:', error);
    res.status(500).json({ error: 'Erro ao remover arte do álbum' });
  }
});

export default router;
