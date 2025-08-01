const loginQuery = `
  SELECT *
  FROM usuarios
  WHERE username = $1 AND password_hash = $2
`;

module.exports = { loginQuery };