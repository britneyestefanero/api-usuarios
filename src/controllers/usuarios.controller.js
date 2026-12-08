import { pool } from '../config/db.js';

const COLUMNAS = 'id, nombre, correo, telefono, activo, creado_en';

export const listar = async (req, res) => {
  const { columna, dir, q, limite, pagina } = res.locals.consulta;
  const { rows } = await pool.query(
    `SELECT ${COLUMNAS} FROM usuarios
     WHERE nombre ILIKE $1
     ORDER BY ${columna} ${dir}
     LIMIT $2 OFFSET $3`,
    [`%${q}%`, limite, (pagina - 1) * limite]
  );
  res.json(rows);
};

export const obtener = async (req, res) => {
  const { rows } = await pool.query(`SELECT ${COLUMNAS} FROM usuarios WHERE id = $1`, [res.locals.id]);
  if (rows.length === 0) return res.status(404).json({ mensaje: 'Usuario no encontrado' });
  res.json(rows[0]);
};

export const crear = async (req, res) => {
  const { nombre, correo, telefono } = req.body;
  const { rows } = await pool.query(
    `INSERT INTO usuarios (nombre, correo, telefono) VALUES ($1, $2, $3) RETURNING ${COLUMNAS}`,
    [nombre, correo, telefono]
  );
  res.status(201).json(rows[0]);
};

export const actualizar = async (req, res) => {
  const { nombre, correo, telefono } = req.body;
  const { rows } = await pool.query(
    `UPDATE usuarios SET nombre = $1, correo = $2, telefono = $3 WHERE id = $4 RETURNING ${COLUMNAS}`,
    [nombre, correo, telefono, res.locals.id]
  );
  if (rows.length === 0) return res.status(404).json({ mensaje: 'Usuario no encontrado' });
  res.json(rows[0]);
};

export const eliminar = async (req, res) => {
  const r = await pool.query('DELETE FROM usuarios WHERE id = $1', [res.locals.id]);
  if (r.rowCount === 0) return res.status(404).json({ mensaje: 'Usuario no encontrado' });
  res.status(204).send();
};
