const { query } = require('../config/db');
const { 
  getAllPostulantesQuery,
  getAllDescartadosQuery,
  getPostulanteByIdQuery,
  setSeleccionadoQuery,
  setDescartadoQuery
} = require('../queries/postulanteQueries');

const getAllPostulantes = async (req, res) => {
  try {
    const result = await query(getAllPostulantesQuery);
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching postulantes' });
  }
};

const getAllDescartados = async (req, res) => {
  try {
    const result = await query(getAllDescartadosQuery);
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching descartados' });
  }
};

const getPostulanteById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query(getPostulanteByIdQuery, [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Postulante not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching postulante' });
  }
};

const setSeleccionado = async (req, res) => {
  const { id_postulante, id_usuario_que_selecciono, fecha } = req.body;
  try {
    const result = await query(setSeleccionadoQuery, [
      id_postulante, 
      id_usuario_que_selecciono, 
      fecha
    ]);
    res.json({ message: 'Postulante seleccionado successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error selecting postulante' });
  }
};

const setDescartado = async (req, res) => {
  const { id_postulante, id_usuario_que_descarto, motivo_descarte, fecha } = req.body;
  try {
    const result = await query(setDescartadoQuery, [
      id_postulante,
      id_usuario_que_descarto,
      motivo_descarte,
      fecha
    ]);
    res.json({ message: 'Postulante descartado successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error discarding postulante' });
  }
};

module.exports = {
  getAllPostulantes,
  getAllDescartados,
  getPostulanteById,
  setSeleccionado,
  setDescartado
};