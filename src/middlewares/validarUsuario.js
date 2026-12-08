const PERMITIDOS = ['nombre', 'correo', 'telefono'];

const REGEX_NOMBRE = /^[\p{L}][\p{L}\s.'-]{2,79}$/u;
const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REGEX_TELEFONO = /^9\d{8}$/;

export function validarUsuario(req, res, next) {
  const cuerpo = req.body ?? {};
  const errores = [];

  // TODO 6: campos fuera de la lista blanca
  const extra = Object.keys(cuerpo).filter((k) => !PERMITIDOS.includes(k));
  if (extra.length > 0) errores.push(`campos no permitidos: ${extra.join(', ')}`);

  // TODO 7: validar con regex
  if (typeof cuerpo.nombre !== 'string' || !REGEX_NOMBRE.test(cuerpo.nombre.trim())) {
    errores.push('nombre no válido (3 a 80 letras)');
  }
  if (
    typeof cuerpo.correo !== 'string' ||
    cuerpo.correo.trim().length > 120 ||
    !REGEX_CORREO.test(cuerpo.correo.trim())
  ) {
    errores.push('correo no válido');
  }
  if (cuerpo.telefono != null) {
    const t = cuerpo.telefono;
    if (
      (typeof t !== 'string' && typeof t !== 'number') ||
      !REGEX_TELEFONO.test(String(t))
    ) {
      errores.push('telefono no válido (9 dígitos, empieza en 9)');
    }
  }

  if (errores.length > 0) {
    return res.status(400).json({ mensaje: 'Datos no válidos', errores });
  }

  const { nombre, correo, telefono } = cuerpo;
  req.body = {
    nombre: nombre.trim(),
    correo: correo.trim().toLowerCase(),
    telefono: telefono == null ? null : String(telefono),
  };
  next();
}
