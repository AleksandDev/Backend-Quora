import express from 'express';
import db from './config/db.js';
import userRoutes from './routes/usersRoutes.js';

const app = express();

app.use(express.json());
app.use(userRoutes);

try {
  await db.query('SELECT NOW()');
  console.log('Conexão com o banco de dados estabelecida com sucesso.');
} catch (error) {
  console.error('Erro ao conectar ao banco de dados:', error.message);
}

export default app;