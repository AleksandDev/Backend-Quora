import express from 'express';
import db from '../config/db.js';
import app from '../app.js';

async function criarUsuario(req, res) {
    try {
        const { nome, email, senha, foto, data_cadastro } = req.body;
        const query = 'INSERT INTO usuario (nome, email, senha, foto, data_cadastro) VALUES ($1, $2, $3, $4, $5)';
        const result = await db.query(query, [nome, email, senha, foto, data_cadastro]);
        res.status(201).json({ 
            message: 'Usuário criado com sucesso', 
            usuario: result
        });
    } catch (error) {
        console.error('Erro ao criar usuário:', error);
        res.status(500).json({ message: 'Erro ao criar usuário', error: error.message });
    }
}

async function buscarUsuarios(req, res) {
    try {
        const query = 'SELECT * FROM usuario';
        const result = await db.query(query);
        res.status(200).json({ message: 'Usuários encontrados', usuario: result });
    } catch (error) {
        console.error('Erro ao buscar usuários:', error);
        res.status(500).json({ message: 'Erro ao buscar usuários', error: error.message });
    }
}

async function buscarUsuarioPorId(req, res) {
    try {
        const { id } = req.params;
        const query = 'SELECT * FROM usuario WHERE id_usuario = $1';
        const result = await db.query(query, [id]);
        if (result.length === 0) {
            return res.status(404).json({ message: 'Usuário não encontrado' });
        }
        res.status(200).json({ message: 'Usuário encontrado', usuario: result });
    } catch (error) {
        console.error('Erro ao buscar usuário:', error);
        res.status(500).json({ message: 'Erro ao buscar usuário', error: error.message });
    }
}

async function atualizarUsuario(req, res) {
    try {
        const { id } = req.params;
        const { nome, email, senha, foto, data_cadastro } = req.body;
        const query = 'UPDATE usuario SET nome = $1, email = $2, senha = $3, foto = $4, data_cadastro = $5 WHERE id_usuario = $6';
        const result = await db.query(query, [nome, email, senha, foto, data_cadastro, id]);
        if (result.length === 0) {
            return res.status(404).json({ message: 'Usuário não encontrado' });
        }
        res.status(200).json({ message: 'Usuário atualizado com sucesso', usuario: result });
    } catch (error) {
        console.error('Erro ao atualizar usuário:', error);
        res.status(500).json({ message: 'Erro ao atualizar usuário', error: error.message });
    }
}

async function atualizarUsuarioParcialmente(req, res) {
    try {
        const { id } = req.params;
        const { nome, email, senha, foto, data_cadastro } = req.body;
        const query = 'UPDATE usuario SET nome = COALESCE($1, nome), email = COALESCE($2, email), senha = COALESCE($3, senha), foto = COALESCE($4, foto), data_cadastro = COALESCE($5, data_cadastro) WHERE id_usuario = $6';
        const result = await db.query(query, [nome, email, senha, foto, data_cadastro, id]);
        if (result.length === 0) {
            return res.status(404).json({ message: 'Usuário não encontrado' });
        }
        res.status(200).json({ message: 'Usuário atualizado com sucesso', usuario: result });
    } catch (error) {
        console.error('Erro ao atualizar usuário parcialmente:', error);
        res.status(500).json({ message: 'Erro ao atualizar usuário parcialmente', error: error.message });
    }
}

async function deletarUsuario(req, res) {
    try {
        const { id } = req.params;
        const query = 'DELETE FROM usuario WHERE id_usuario = $1';
        const result = await db.query(query, [id]);
        if (result.length === 0) {
            return res.status(404).json({ message: 'Usuário não encontrado' });
        }
        res.status(200).json({ message: 'Usuário removido com sucesso' });
    } catch (error) {
        console.error('Erro ao deletar usuário:', error);
        res.status(500).json({ message: 'Erro ao deletar usuário', error: error.message });
    }
}

export { criarUsuario, buscarUsuarios, buscarUsuarioPorId, atualizarUsuario, atualizarUsuarioParcialmente, deletarUsuario };