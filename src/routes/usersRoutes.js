import { Router } from 'express';
import express from 'express';
import { criarUsuario } from '../controllers/userController.js';
import { buscarUsuarios } from '../controllers/userController.js';
import { buscarUsuarioPorId } from '../controllers/userController.js';
import { atualizarUsuario } from '../controllers/userController.js';
import { atualizarUsuarioParcialmente } from '../controllers/userController.js';
import { deletarUsuario } from '../controllers/userController.js';

const router = express.Router();

router.post('/criar/usuario', criarUsuario);
router.get('/usuarios', buscarUsuarios);
router.get('/usuario/:id', buscarUsuarioPorId);
router.put('/usuario/:id', atualizarUsuario);
router.patch('/usuario/:id', atualizarUsuarioParcialmente);
router.delete('/usuario/:id', deletarUsuario);

export default router;