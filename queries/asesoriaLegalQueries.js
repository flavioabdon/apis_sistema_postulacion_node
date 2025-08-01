const getAllAdjudicadosQuery = `
  SELECT c.id, p.nombre ||' '|| p.apellido_paterno ||' '|| p.apellido_materno as nombre, 
         p.cedula_identidad, p.celular, pc.nombre_proceso, pc.cantidad_casos, 
         pc.monto_numeral, pc.responsable_unidad_solicitante, 
         c.nro_control, c.nro_grupo, c.nro_adjudicacion, c.nro_preventivo, 
         c.nro_certificacion_poa, c.nro_fuc, p.archivo_ci, p.archivo_hoja_de_vida 
  FROM contrataciones c JOIN postulantes p ON c.id_postulante = p.id 
  FULL JOIN procesos_contratacion pc ON pc.id = c.id_proceso_contratacion 
  WHERE estado_seleccionado = 'adjudicado' AND motivo_descarte IS NULL
`;

const getAdjudicadoByIdQuery = `
  SELECT c.id, p.nombre ||' '|| p.apellido_paterno ||' '|| p.apellido_materno as nombre, 
         p.cedula_identidad, p.celular, pc.nombre_proceso, pc.cantidad_casos, 
         pc.monto_numeral, pc.responsable_unidad_solicitante, 
         c.nro_control, c.nro_grupo, c.nro_adjudicacion, c.nro_preventivo, 
         c.nro_certificacion_poa, c.nro_fuc, p.archivo_ci, p.archivo_hoja_de_vida 
  FROM contrataciones c JOIN postulantes p ON c.id_postulante = p.id 
  FULL JOIN procesos_contratacion pc ON pc.id = c.id_proceso_contratacion 
  WHERE estado_seleccionado = 'adjudicado' AND motivo_descarte IS NULL AND c.id = $1
`;

const getConContratoQuery = `
  SELECT * FROM contrataciones c JOIN postulantes p ON c.id_postulante = p.id 
  WHERE estado_seleccionado = 'contrato' AND motivo_descarte IS NULL
`;

const setPDSEQuery = `
  UPDATE contrataciones 
  SET nro_pdse = $1, estado_seleccionado = 'contrato'
  WHERE id = $2
`;

module.exports = {
  getAllAdjudicadosQuery,
  getAdjudicadoByIdQuery,
  getConContratoQuery,
  setPDSEQuery
};