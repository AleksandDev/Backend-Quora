import { Router } from 'express';
import express from 'express';
import { criarComentario } from '../controllers/commentController.js';
import { buscarComentarios } from '../controllers/commentController.js';
import { buscarComentarioPorId } from '../controllers/commentController.js';
import { atualizarComentario } from '../controllers/commentController.js';
import { deletarComentario } from '../controllers/commentController.js';

const router = express.Router();

router.post('/criar/comentario', criarComentario);
router.get('/comentarios', buscarComentarios);
router.get('/comentario/:id', buscarComentarioPorId);
router.put('/comentario/:id', atualizarComentario);
router.delete('/comentario/:id', deletarComentario);

export default router;