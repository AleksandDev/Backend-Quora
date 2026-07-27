import express from 'express';
import db from '../config/db.js';
import app from '../app.js';

async function criarLike(req, res) {
    try {
        const { id_usuario, id_post } = req.body;
        const query = 'INSERT INTO like_post (id_usuario, id_post) VALUES ($1, $2)';
        const result = await db.query(query, [id_usuario, id_post]);
        res.status(201).json({ 
            message: 'Like criado com sucesso', 
            like: result
        });
    } catch (error) {
        console.error('Erro ao criar like:', error);
        res.status(500).json({ message: 'Erro ao criar like', error: error.message });
    }
};

async function buscarLikes(req, res) {
    try {
        const query = 'SELECT * FROM like_post';
        const result = await db.query(query);
        res.status(200).json({ message: 'Likes encontrados', likes: result.rows });
    } catch (error) {
        console.error('Erro ao buscar likes:', error);
        res.status(500).json({ message: 'Erro ao buscar likes', error: error.message });
    }
};

async function deletarLike(req, res) {
    try {
        const { id } = req.params;
        const query = 'DELETE FROM like_post WHERE id_like = $1';
        await db.query(query, [id]);
        res.status(200).json({ message: 'Like removido com sucesso' });
    } catch (error) {
        console.error('Erro ao remover like:', error);
        res.status(500).json({ message: 'Erro ao remover like', error: error.message });
    }
};

export { criarLike, buscarLikes, deletarLike };