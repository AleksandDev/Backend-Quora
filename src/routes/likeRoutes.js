import { Router } from 'express';
import express from 'express';
import { criarLike } from '../controllers/likeController.js';
import { buscarLikes } from '../controllers/likeController.js';
import { deletarLike } from '../controllers/likeController.js';

const router = express.Router();

router.post('/criar/like', criarLike);
router.get('/likes', buscarLikes);
router.delete('/like/:id', deletarLike);

export default router;