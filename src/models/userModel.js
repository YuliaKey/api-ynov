const db = require('../config/db');

const User = {
  create: async (name, email) => {
    const result = await db.query(
      'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *',
      [name, email]
    );
    return result.rows[0];
  },

  findByEmail: async (email) => {
    const result = await db.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );
    return result.rows[0];
  },

  create: async (name, email) => {
    const result = await db.query(
      'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *',
      [name, email]
    );
    return result.rows[0];
  },

  findAll: async () => {
    const result = await db.query('SELECT * FROM users');
    return result.rows;
  },

  findById: async (id) => {
    const result = await db.query(
      'SELECT * FROM users WHERE id = $1',
      [id]
    );
    return result.rows[0];
  },

  update: async (id, name, email) => {
    await db.query(
      'UPDATE users SET name = $1, email = $2 WHERE id = $3',
      [name, email, id]
    );
  },

  delete: async (id) => {
    await db.query(
      'DELETE FROM users WHERE id = $1',
      [id]
    );
  },

  deleteAll: async () => {
    await db.query('DELETE FROM users');
  }
};

module.exports = User;
