const express = require('express');
const router = express.Router();
const db = require('../db');

// GET ทั้งหมด
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM attractions');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET ตาม id
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM attractions WHERE id = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ message: 'Attraction not found' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST สร้างข้อมูลใหม่
router.post('/', async (req, res) => {
    const { name, detail, coverimage, latitude, longitude, likes } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO attractions (name, detail, coverimage, latitude, longitude, likes) VALUES (?, ?, ?, ?, ?, ?)',
            [name, detail, coverimage, latitude, longitude, likes || 0]
        );
        res.status(201).json({ id: result.insertId, message: 'Attraction created successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT อัปเดตข้อมูลที่มีอยู่
router.put('/:id', async (req, res) => {
    const { name, detail, coverimage, latitude, longitude, likes } = req.body;
    try {
        const [result] = await db.query(
            'UPDATE attractions SET name = ?, detail = ?, coverimage = ?, latitude = ?, longitude = ?, likes = ? WHERE id = ?',
            [name, detail, coverimage, latitude, longitude, likes, req.params.id]
        );
        if (result.affectedRows === 0) return res.status(404).json({ message: 'Attraction not found' });
        res.json({ message: 'Attraction updated successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE ตาม id
router.delete('/:id', async (req, res) => {
    try {
        const [result] = await db.query('DELETE FROM attractions WHERE id = ?', [req.params.id]);
        if (result.affectedRows === 0) return res.status(404).json({ message: 'Attraction not found' });
        res.json({ message: 'Attraction deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;