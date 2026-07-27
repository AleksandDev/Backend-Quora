import { Router } from 'express';
import express from 'express';
import {
    criarCategoria, 
    buscarCategorias, 
    buscarCategoriaPorId, 
    atualizarCategoria,
    atualizarCategoriaParcialmente,
    deletarCategoria
} from '../controllers/categoryController.js';

const router = express.Router();

router.post('/criar/categoria', criarCategoria);
router.get('/categorias', buscarCategorias);
router.get('/categorias/:id', buscarCategoriaPorId);
router.put('/categorias/:id', atualizarCategoria);
router.patch('/categorias/:id', atualizarCategoriaParcialmente);
router.delete('/categorias/:id', deletarCategoria);

export default router;
