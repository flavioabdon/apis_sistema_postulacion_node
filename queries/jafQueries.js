const getAllSeleccionadosQuery = `
  SELECT c.id, p.nombre ||' '|| p.apellido_paterno ||' '|| p.apellido_materno as nombre, 
         p.cedula_identidad, p.celular, 
         p.zona ||' Calle/Av ' || p.calle_avenida ||' Nro. ' || p.numero_domicilio as direccion, 
         p.archivo_ci, p.archivo_hoja_de_vida 
  FROM contrataciones c JOIN postulantes p ON c.id_postulante = p.id 
  WHERE c.estado_seleccionado = 'seleccionado' AND motivo_descarte IS NULL
`;

const getAllAdjudicadosQuery = `
  SELECT c.id, p.nombre ||' '|| p.apellido_paterno ||' '|| p.apellido_materno as nombre, 
         p.cedula_identidad, p.celular, pc.nombre_proceso, 
         c.nro_control, c.nro_grupo, c.nro_adjudicacion, c.nro_preventivo, 
         c.nro_certificacion_poa, c.nro_fuc, p.archivo_ci, p.archivo_hoja_de_vida 
  FROM contrataciones c JOIN postulantes p ON c.id_postulante = p.id
  FULL JOIN procesos_contratacion pc ON pc.id = c.id_proceso_contratacion 
  WHERE c.estado_seleccionado = 'adjudicado' AND motivo_descarte IS NULL
`;

const setNuevoRegistroJafQuery = `
  UPDATE contrataciones
  SET 
    id_proceso_contratacion = $1,
    nro_control = $2,
    nro_grupo = $3,
    nro_adjudicacion = $4,
    nro_preventivo = $5,
    nro_certificacion_poa = $6,
    nro_fuc = $7,
    estado_seleccionado = 'adjudicado'
  WHERE id = $8
    AND NOT EXISTS (
      SELECT 1
      FROM contrataciones
      WHERE id_postulante = (
        SELECT id_postulante FROM contrataciones WHERE id = $8
      )
      AND estado_seleccionado = 'seleccionado'
      AND id <> $8
    )
`;

const updateRegistroQuery = `
  UPDATE contrataciones
  SET 
    id_proceso_contratacion = $1,
    nro_control = $2,
    nro_grupo = $3,
    nro_adjudicacion = $4,
    nro_preventivo = $5,
    nro_certificacion_poa = $6,
    nro_fuc = $7,
    estado_seleccionado = 'adjudicado'
  WHERE id = $8
`;

module.exports = {
  getAllSeleccionadosQuery,
  getAllAdjudicadosQuery,
  setNuevoRegistroJafQuery,
  updateRegistroQuery
};