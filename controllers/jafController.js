const { query } = require('../config/db');
const { 
  getAllSeleccionadosQuery,
  getAllAdjudicadosQuery,
  setNuevoRegistroJafQuery,
  updateRegistroQuery
} = require('../queries/jafQueries');

const getAllSeleccionados = async (req, res) => {
  try {
    const result = await query(getAllSeleccionadosQuery);
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching seleccionados' });
  }
};

const getAllAdjudicados = async (req, res) => {
  try {
    const result = await query(getAllAdjudicadosQuery);
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching adjudicados' });
  }
};

const setNuevoRegistroJaf = async (req, res) => {
  const { id } = req.params;
  const { 
    id_proceso_contratacion,
    nro_control,
    nro_grupo,
    nro_adjudicacion,
    nro_preventivo,
    nro_certificacion_poa,
    nro_fuc
  } = req.body;
  
  try {
    await query(setNuevoRegistroJafQuery, [
      id_proceso_contratacion,
      nro_control,
      nro_grupo,
      nro_adjudicacion,
      nro_preventivo,
      nro_certificacion_poa,
      nro_fuc,
      id
    ]);
    res.json({ message: 'Registro JAF actualizado successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error updating registro JAF' });
  }
};

const updateRegistro = async (req, res) => {
  const { id } = req.params;
  const { 
    id_proceso_contratacion,
    nro_control,
    nro_grupo,
    nro_adjudicacion,
    nro_preventivo,
    nro_certificacion_poa,
    nro_fuc
  } = req.body;
  
  try {
    await query(updateRegistroQuery, [
      id_proceso_contratacion,
      nro_control,
      nro_grupo,
      nro_adjudicacion,
      nro_preventivo,
      nro_certificacion_poa,
      nro_fuc,
      id
    ]);
    res.json({ message: 'Registro actualizado successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error updating registro' });
  }
};

module.exports = {
  getAllSeleccionados,
  getAllAdjudicados,
  setNuevoRegistroJaf,
  updateRegistro
};