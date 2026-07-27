import express from 'express';
import db from '../config/db.js';
import app from '../app.js';

async function criarPublicacao(req, res) {
    try {
        const { id_usuario, id_categoria, titulo, conteudo, imagem_capa, status } = req.body;
        const query = 'INSERT INTO post (id_usuario, id_categoria, titulo, conteudo, imagem_capa, status) VALUES ($1, $2, $3, $4, $5, $6)';
        const result = await db.query(query, [id_usuario, id_categoria, titulo, conteudo, imagem_capa, status]);
        res.status(201).json({ 
            message: 'Publicação criada com sucesso',
            id_post: result.insertId 
        });
    } catch (error) {
        console.error('Erro ao criar publicação:', error);
        res.status(500).json({ message: 'Erro ao criar publicação', error: error.message });
    }
}

async function buscarPublicacoes(req, res) {
    try {
        const query = 'SELECT * FROM post WHERE status = $1';
        const result = await db.query(query, ['publicado']);
        res.status(200).json({ message: 'Publicações encontradas', post: result });
    } catch (error) {
        console.error('Erro ao buscar publicações:', error);
        res.status(500).json({ message: 'Erro ao buscar publicações', error: error.message });
    }
}

async function buscarPublicacaoPorId(req, res) {
    try {
        const { id } = req.params;
        const query = 'SELECT * FROM post WHERE id = $1';
        const result = await db.query(query, [id]);
        if (result.length === 0) {
            return res.status(404).json({ message: 'Publicação não encontrada' });
        }
        res.status(200).json({ message: 'Publicação encontrada', post: result });
    } catch (error) {
        console.error('Erro ao buscar publicação:', error);
        res.status(500).json({ message: 'Erro ao buscar publicação', error: error.message });
    }
}


async function atualizarPublicacao(req, res) {
    try {
        const { id } = req.params;
        const { titulo, conteudo, imagem_capa, data_publicacao, status } = req.body;
        const query = 'UPDATE post SET titulo = $1, conteudo = $2, imagem_capa = $3, data_publicacao = $4, status = $5 WHERE id = $6';
        const result = await db.query(query, [titulo, conteudo, imagem_capa, data_publicacao, status, id]);
        res.status(200).json({ message: 'Publicação atualizada com sucesso' });
    } catch (error) {
        console.error('Erro ao atualizar publicação:', error);
        res.status(500).json({ message: 'Erro ao atualizar publicação', error: error.message });
    }
};


async function atualizarPublicacaoParcialmente(req, res) {
    try {
        const { id } = req.params;
        const { titulo, conteudo, imagem_capa, data_publicacao, status } = req.body;
        const query = 'UPDATE post SET titulo = COALESCE($1, titulo), conteudo = COALESCE($2, conteudo), imagem_capa = COALESCE($3, imagem_capa), data_publicacao = COALESCE($4, data_publicacao), status = COALESCE($5, status) WHERE id = $6';
        const result = await db.query(query, [titulo, conteudo, imagem_capa, data_publicacao, status, id]);
        res.status(200).json({ message: 'Publicação atualizada parcialmente com sucesso' });
    } catch (error) {
        console.error('Erro ao atualizar publicação parcialmente:', error);
        res.status(500).json({ message: 'Erro ao atualizar publicação parcialmente', error: error.message });
    }
}

async function deletarPublicacao(req, res) {
    try {
        const { id } = req.params;
        const query = 'DELETE FROM post WHERE id = $1';
        await db.query(query, [id]);
        res.status(200).json({ message: 'Publicação deletada com sucesso' });
    } catch (error) {
        console.error('Erro ao deletar publicação:', error);
        res.status(500).json({ message: 'Erro ao deletar publicação', error: error.message });
    }
}

export { criarPublicacao, buscarPublicacoes, buscarPublicacaoPorId, atualizarPublicacao, atualizarPublicacaoParcialmente, deletarPublicacao };