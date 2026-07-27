import express from 'express';
import db from '../config/db.js';
import app from '../app.js'; 

async function criarComentario(req, res) {
    try {
        const { id_post, id_usuario, texto } = req.body;
        const query = 'INSERT INTO comentario (id_post, id_usuario, texto) VALUES ($1, $2, $3)';
        const result = await db.query(query, [id_post, id_usuario, texto]);
        res.status(201).json({ 
            message: 'Comentário criado com sucesso',
            comentario: result
        });
    } catch (error) {
        console.error('Erro ao criar comentário:', error);
        res.status(500).json({ message: 'Erro ao criar comentário', error: error.message });
    }
};

async function buscarComentarios(req, res) {
    try {
        const query = 'SELECT * FROM comentario';
        const result = await db.query(query);
        res.status(200).json({ message: 'Comentários encontrados', comentarios: result.rows });
    } catch (error) {
        console.error('Erro ao buscar comentários:', error);
        res.status(500).json({ message: 'Erro ao buscar comentários', error: error.message });
    }
};

async function buscarComentarioPorId(req, res) {
    try {
        const { id } = req.params;
        const query = 'SELECT * FROM comentario WHERE id_comentario = $1';
        const result = await db.query(query, [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Comentário não encontrado' });
        }
        res.status(200).json({ message: 'Comentário encontrado', comentario: result.rows });
    } catch (error) {
        console.error('Erro ao buscar comentário:', error);
        res.status(500).json({ message: 'Erro ao buscar comentário', error: error.message });
    }
};

async function atualizarComentario(req, res) {
    try {
        const { id } = req.params;
        const { texto } = req.body;
        const query = 'UPDATE comentario SET texto = $1 WHERE id_comentario = $2';
        const result = await db.query(query, [texto, id]);
        res.status(200).json({ message: 'Comentário atualizado com sucesso' });
    } catch (error) {
        console.error('Erro ao atualizar comentário:', error);
        res.status(500).json({ message: 'Erro ao atualizar comentário', error: error.message });
    }
};

async function deletarComentario(req, res) {
    try {
        const { id } = req.params;
        const query = 'DELETE FROM comentario WHERE id_comentario = $1';
        const result = await db.query(query, [id]);
        res.status(200).json({ message: 'Comentário deletado com sucesso' });
    } catch (error) {
        console.error('Erro ao deletar comentário:', error);
        res.status(500).json({ message: 'Erro ao deletar comentário', error: error.message });
    }
};

export { criarComentario, buscarComentarios, buscarComentarioPorId, atualizarComentario, deletarComentario };