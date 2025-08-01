const { query } = require('../config/db');
const { 
  getAllProcesosQuery,
  setNuevoProcesoQuery,
  updateProcesoQuery
} = require('../queries/procesoContratacionQueries');

const getAllProcesos = async (req, res) => {
  try {
    const result = await query(getAllProcesosQuery);
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching procesos' });
  }
};

const setNuevoProceso = async (req, res) => {
  const { 
    nombre_proceso, 
    monto_numeral, 
    monto_literal, 
    cantidad_casos, 
    unidad_solicitante, 
    responsable, 
    fecha_firma 
  } = req.body;
  
  try {
    const result = await query(setNuevoProcesoQuery, [
      nombre_proceso,
      nombre_proceso,
      monto_numeral,
      monto_literal,
      cantidad_casos,
      unidad_solicitante,
      responsable,
      fecha_firma
    ]);
    res.json({ message: 'Proceso creado successfully', id: result.rows[0].id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error creating proceso' });
  }
};

const updateProceso = async (req, res) => {
  const { id } = req.params;
  const { 
    nombre_proceso, 
    monto_numeral, 
    cantidad_casos, 
    unidad_solicitante, 
    responsable, 
    fecha_firma 
  } = req.body;
  
  try {
    await query(updateProcesoQuery, [
      nombre_proceso,
      nombre_proceso,
      monto_numeral,
      cantidad_casos,
      unidad_solicitante,
      responsable,
      fecha_firma,
      id
    ]);
    res.json({ message: 'Proceso actualizado successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error updating proceso' });
  }
};

module.exports = {
  getAllProcesos,
  setNuevoProceso,
  updateProceso
};