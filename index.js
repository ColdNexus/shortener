
require('dotenv').config();
const express = require('express');
const { Pool } = require('pg');

const pool = new Pool({connectionString: process.env.DATABASE_URL});

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.post('/shorten', async (req, res) => {
    if (!req.body.url || !req.body.short_code) {
        return res.status(400).json({error: 'bad request'}); 
    }
    if (typeof req.body.url !== 'string') {
        return res.status(400).json({error: 'not a url'});
    }
    const url = req.body.url.startsWith('http') ? req.body.url : `https://${req.body.url}`;
    try {
        new URL(url);
    } catch (err) {
        return res.status(400).json({error: 'bad url'});
    }
    if (req.body.short_code.length > 20) {
        return res.status(400).json({error: 'short code too long'});
    }
    if (!/^[a-zA-Z0-9_-]+$/.test(req.body.short_code)) {
        return res.status(400).json({error: 'invalid characters in short code'});
    }
    try {
        const result = await pool.query(
            'INSERT INTO links (url, short_code) VALUES ($1, $2) RETURNING id', 
            [url, req.body.short_code]
        );
        res.status(201).json({
            id: result.rows[0].id,
            url: url,
            short_code: req.body.short_code,
        });
    } catch (err) {
        if (err.code === '23505') {
            res.status(409).json({error: 'conflict'});
        } else {
            res.status(500).json({error: 'db error'});
        }
    }
});

app.get('/:code', async (req, res) => {
    try {
        const result = await pool.query('SELECT url FROM links WHERE short_code = $1', [req.params.code]);
        const row = result.rows[0];
        if (!row) {
            res.status(404).json({error: 'not found'});
            return;
        }
        res.redirect(row.url);
    } catch (err) {
        return res.status(500).json({error: 'db error'});
    }
});

async function start() {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS links (
                id SERIAL PRIMARY KEY,
                url TEXT NOT NULL,
                short_code TEXT NOT NULL UNIQUE
            );`)
            
        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error('Failed to start: ', err.message);
        process.exit(1);
    }
}

start();
