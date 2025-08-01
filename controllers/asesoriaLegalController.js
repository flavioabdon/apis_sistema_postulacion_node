const { query } = require('../config/db');
const { 
  getAllAdjudicadosQuery,
  getAdjudicadoByIdQuery,
  getConContratoQuery,
  setPDSEQuery
} = require('../queries/asesoriaLegalQueries');

const getAllAdjudicados = async (req, res) => {
  try {
    const result = await query(getAllAdjudicadosQuery);
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching adjudicados' });
  }
};

const getAdjudicadoById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query(getAdjudicadoByIdQuery, [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Adjudicado not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching adjudicado' });
  }
};

const getConContrato = async (req, res) => {
  try {
    const result = await query(getConContratoQuery);
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching contratos' });
  }
};

const setPDSE = async (req, res) => {
  const { id } = req.params;
  const { nro_pdse } = req.body;
  
  try {
    await query(setPDSEQuery, [nro_pdse, id]);
    res.json({ message: 'PDSE actualizado successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error updating PDSE' });
  }
};

module.exports = {
  getAllAdjudicados,
  getAdjudicadoById,
  getConContrato,
  setPDSE
};