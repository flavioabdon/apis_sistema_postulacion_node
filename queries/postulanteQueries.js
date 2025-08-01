const getAllPostulantesQuery = `
  SELECT p.id, p.nombre ||' '|| p.apellido_paterno ||' '|| p.apellido_materno as nombre, 
         p.cedula_identidad, p.celular, p.experiencia_general, p.carrera, 
         p.archivo_ci, p.archivo_hoja_de_vida, p.archivo_no_militancia,
         p.archivo_screenshot_celular
  FROM postulantes p LEFT JOIN contrataciones c ON p.id = c.id_postulante 
  WHERE c.id_postulante IS NULL
`;

const getAllDescartadosQuery = `
  SELECT p.id, p.nombre ||' '|| p.apellido_paterno ||' '|| p.apellido_materno as nombre, 
         p.cedula_identidad, p.celular, p.experiencia_general, p.carrera, 
         p.archivo_ci, p.archivo_hoja_de_vida, p.archivo_no_militancia,
         p.archivo_screenshot_celular
  FROM postulantes p LEFT JOIN contrataciones c ON p.id = c.id_postulante 
  WHERE c.estado_seleccionado = 'descartado'
`;

const getPostulanteByIdQuery = `
  SELECT p.nombre ||' '|| p.apellido_paterno ||' '|| p.apellido_materno as nombre, 
         p.cedula_identidad, p.celular 
  FROM postulantes p LEFT JOIN contrataciones c ON p.id = c.id_postulante 
  WHERE c.id_postulante IS NULL AND p.id = $1
`;

const setSeleccionadoQuery = `
  INSERT INTO contrataciones (
    id_postulante,
    id_usuario_que_selecciono,
    estado_seleccionado,
    fecha_solicitud
  )
  SELECT $1, $2, 'seleccionado', $3
  WHERE NOT EXISTS (
    SELECT 1
    FROM contrataciones
    WHERE id_postulante = $1
      AND estado_seleccionado = 'seleccionado'
  )
  RETURNING id
`;

const setDescartadoQuery = `
  INSERT INTO contrataciones (
    id_postulante,
    id_usuario_que_descarto,
    motivo_descarte,
    estado_seleccionado,
    fecha_solicitud
  ) 
  VALUES ($1, $2, $3, 'descartado', $4)
  RETURNING id
`;

module.exports = {
  getAllPostulantesQuery,
  getAllDescartadosQuery,
  getPostulanteByIdQuery,
  setSeleccionadoQuery,
  setDescartadoQuery
};