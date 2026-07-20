import express from 'express';
import db from '../config/db.js';
import app from '../app.js';

async function criarCategoria(req, res) {
    try {
        const { nome, descricao } = req.body;
        const query = 'INSERT INTO categoria (nome, descricao) VALUES ($1, $2)';
        const result = await db.query(query, [nome, descricao]);
        res.status(201).json({ 
            message: 'Categoria criada com sucesso',
            categoria: result 
        });
    } catch (error) {
        console.error('Erro ao criar categoria:', error);
        res.status(500).json({ message: 'Erro ao criar categoria', error: error.message });
    }
}

async function buscarCategorias(req, res) {
    try {
        const query = 'SELECT * FROM categoria';
        const result = await db.query(query);
        res.status(200).json({ message: 'Categorias encontradas', categoria: result });
    } catch (error) {
        console.error('Erro ao buscar categorias:', error);
        res.status(500).json({ message: 'Erro ao buscar categorias', error: error.message });
    }
}

async function buscarCategoriaPorId(req, res) {
    try {
        const { id } = req.params;
        const query = 'SELECT * FROM categoria WHERE id_categoria = $1';
        const result = await db.query(query, [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Categoria não encontrada' });
        }
        res.status(200).json({ message: 'Categoria encontrada', categoria: result });
    } catch (error) {
        console.error('Erro ao buscar categoria por ID:', error);
        res.status(500).json({ message: 'Erro ao buscar categoria por ID', error: error.message });
    }
}

async function atualizarCategoria(req, res) {
    try {
        const { id } = req.params;
        const { nome, descricao } = req.body;
        const query = 'UPDATE categoria SET nome = $1, descricao = $2 WHERE id_categoria = $3 RETURNING *';
        const result = await db.query(query, [nome, descricao, id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Categoria não encontrada' });
        }
        res.status(200).json({ message: 'Categoria atualizada com sucesso', categoria: result });
    } catch (error) {
        console.error('Erro ao atualizar categoria:', error);
        res.status(500).json({ message: 'Erro ao atualizar categoria', error: error.message });
    }
}

async function atualizarCategoriaParcialmente(req, res) {
    try {
        const { id } = req.params;
        const { nome, descricao } = req.body;
        const query = 'UPDATE categoria SET nome = COALESCE($1, nome), descricao = COALESCE($2, descricao) WHERE id_categoria = $3 RETURNING *';
        const result = await db.query(query, [nome, descricao, id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Categoria não encontrada' });
        }
        res.status(200).json({ message: 'Categoria atualizada com sucesso', categoria: result });
    } catch (error) {
        console.error('Erro ao atualizar categoria parcialmente:', error);
        res.status(500).json({ message: 'Erro ao atualizar categoria parcialmente', error: error.message });
    }
}

async function deletarCategoria(req, res) {
    try {
        const { id } = req.params;
        const query = 'DELETE FROM categoria WHERE id_categoria = $1 RETURNING *';
        const result = await db.query(query, [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Categoria não encontrada' });
        }
        res.status(200).json({ message: 'Categoria deletada com sucesso', categoria: result });
    } catch (error) {
        console.error('Erro ao deletar categoria:', error);
        res.status(500).json({ message: 'Erro ao deletar categoria', error: error.message });
    }
}

export { criarCategoria, buscarCategorias, buscarCategoriaPorId, atualizarCategoria, atualizarCategoriaParcialmente, deletarCategoria };