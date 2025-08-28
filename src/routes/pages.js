const express = require('express');
const pool = require('../db');
const router = express.Router();

// Obtener contenido de una página
router.get('/:number', async (req, res) => {
  const { number } = req.params;
  try {
    const result = await pool.query('SELECT * FROM pages WHERE page_number = $1', [number]);
    if (result.rows.length === 0) return res.status(404).json({ message: 'Página no encontrada' });
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Escribir letra en la página
router.post('/:number/letter', async (req, res) => {
  const { number } = req.params;
  const { letter } = req.body;

  try {
    // Obtener contenido actual
    const result = await pool.query('SELECT * FROM pages WHERE page_number = $1', [number]);
    if (result.rows.length === 0) return res.status(404).json({ message: 'Página no encontrada' });

    const currentContent = result.rows[0].content + letter;

    // Actualizar página
    await pool.query('UPDATE pages SET content = $1, last_edited = NOW() WHERE page_number = $2', [currentContent, number]);

    res.json({ success: true, content: currentContent });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
