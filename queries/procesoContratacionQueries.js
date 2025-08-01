const getAllProcesosQuery = `
  SELECT * FROM procesos_contratacion
`;

const setNuevoProcesoQuery = `
  INSERT INTO procesos_contratacion (
    nombre_proceso, 
    nombre_proceso_mayusculas, 
    monto_numeral, 
    monto_literal, 
    cantidad_casos, 
    unidad_solicitante, 
    responsable_unidad_solicitante, 
    fecha_firma
  )
  VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
  RETURNING id
`;

const updateProcesoQuery = `
  UPDATE procesos_contratacion
  SET
    nombre_proceso = $1,
    nombre_proceso_mayusculas = $2,
    monto_numeral = $3,
    monto_literal = numero_a_literal($3),
    cantidad_casos = $4,
    unidad_solicitante = $5,
    responsable_unidad_solicitante = $6,
    fecha_firma = $7
  WHERE id = $8
`;

module.exports = {
  getAllProcesosQuery,
  setNuevoProcesoQuery,
  updateProcesoQuery
};