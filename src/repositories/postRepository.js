import db from '../config/db.js';

async function criarPost(id_usuario, titulo, conteudo, id_categoria) {
    const post = await db.query(
        'INSERT INTO posts (id_usuario, titulo, conteudo, id_categoria) VALUES ($1, $2, $3, $4) RETURNING *',
        [id_usuario, titulo, conteudo, id_categoria]
    );
    return post.rows[0];
}

async function buscarPostPorId(id) {
    const post = await db.query('SELECT * FROM posts WHERE id_post = $1', [id]);
    return post.rows[0];
}

async function atualizarPost(id, titulo, conteudo, id_categoria) {
    const post = await db.query(
        'UPDATE posts SET titulo = $1, conteudo = $2, id_categoria = $3 WHERE id_post = $4 RETURNING *',
        [titulo, conteudo, id_categoria, id]
    );
    return post.rows[0];
}

async function atualizarPostParcialmente(id, titulo, conteudo, id_categoria) {
    const post = await db.query(
        'UPDATE posts SET titulo = COALESCE($1, titulo), conteudo = COALESCE($2, conteudo), id_categoria = COALESCE($3, id_categoria) WHERE id_post = $4 RETURNING *',
        [titulo, conteudo, id_categoria, id]
    );
    return post.rows[0];
}

async function deletarPost(id) {
    await db.query('DELETE FROM posts WHERE id_post = $1', [id]);
}

async function listarPostsAleatorios() {
    const posts = await db.query('SELECT * FROM posts');
    return posts.rows;
}

async function listarPostsPorConexao(idUsuario) {
    const posts = await db.query('SELECT * FROM posts WHERE id_usuario = $1', [idUsuario]);
    return posts.rows;
}