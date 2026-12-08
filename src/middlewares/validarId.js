export function validarId(req, res, next) {
  const { id } = req.params;
  if (!/^\d+$/.test(id) || Number(id) < 1 || Number(id) > 2147483647) {
    return res.status(400).json({ mensaje: 'El id debe ser un entero positivo' });
  }
  res.locals.id = Number(id);
  next();
}
