const jwt = require('jsonwebtoken');
const { query } = require('../config/db');
const { loginQuery } = require('../queries/authQueries');

const login = async (req, res) => {
  const { username, password } = req.body;
  
  try {
    const result = await query(loginQuery, [username, password]);
    
    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    const user = result.rows[0];
    const token = jwt.sign(
      { id: user.id, username: user.username, rol: user.rol },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );
    
    res.json({
      status: 'success',
      id: user.id,
      username: user.username,
      rol: user.rol,
      token
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { login };