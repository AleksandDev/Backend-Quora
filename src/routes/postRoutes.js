import { Router } from 'express';
import express from 'express';
import {
    criarPublicacao, 
    buscarPublicacoes, 
    buscarPublicacaoPorId, 
    atualizarPublicacao, 
    atualizarPublicacaoParcialmente, 
    deletarPublicacao 
} from '../controllers/postController.js';

const router = express.Router();

router.post('/criar/publicacao', criarPublicacao);
router.get('/publicacoes', buscarPublicacoes);
router.get('/publicacoes/:id', buscarPublicacaoPorId);
router.put('/publicacoes/:id', atualizarPublicacao);
router.patch('/publicacoes/:id', atualizarPublicacaoParcialmente);
router.delete('/publicacoes/:id', deletarPublicacao);

export default router;